"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
const file_1 = require("./utils/file");
const date_1 = require("./utils/date");
const api_1 = require("./services/api");
const program = new commander_1.Command();
const resolveProfilePath = (profileArg) => {
    if (!profileArg.endsWith('.yaml') && !profileArg.endsWith('.yml')) {
        // Assume it's a person ID
        return path.join(process.cwd(), 'data', 'people', profileArg, 'profile.yaml');
    }
    return path.resolve(profileArg);
};
const processProfile = (profilePath) => {
    if (!fs.existsSync(profilePath)) {
        throw new Error(`Profile file not found: ${profilePath}`);
    }
    console.log(`Reading profile from: ${profilePath}`);
    const profile = (0, file_1.readProfile)(profilePath);
    let { date, time } = profile.birthinfo;
    const { timezone, location } = profile.birthinfo;
    // Handle date if it's parsed as a Date object (js-yaml behavior)
    if (date instanceof Date) {
        date = date.toISOString().split('T')[0];
    }
    // Handle time if it's not a string
    if (typeof time !== 'string') {
        time = String(time);
    }
    const birthDateTimeUtc = (0, date_1.getUtcDateTime)(date, time, timezone);
    const timezoneOffset = (0, date_1.parseTimezoneOffset)(timezone);
    const locationName = `${location.city}, ${location.country}`;
    return {
        profile,
        birthDateTimeUtc,
        timezoneOffset,
        locationName
    };
};
program
    .name('hd')
    .description('Human Design Report Generator CLI');
program
    .command('personal')
    .description('Generate personal Human Design report')
    .argument('<profile>', 'Path to profile.yaml or person ID')
    .option('-l, --language <lang>', 'Language for the report', 'zh-TW')
    .action(async (profileArg, options) => {
    try {
        const profilePath = resolveProfilePath(profileArg);
        const { profile, birthDateTimeUtc, timezoneOffset, locationName } = processProfile(profilePath);
        const request = {
            birthDateTimeUtc,
            name: profile['basic-info'].name,
            gender: profile['basic-info'].gender,
            timezoneOffset,
            locationName,
            language: options.language
        };
        console.log('Calling API with request:', JSON.stringify(request, null, 2));
        const markdown = await (0, api_1.calculateChart)(request);
        // Determine output path
        const outputDir = path.dirname(profilePath);
        const outputPath = path.join(outputDir, 'chart.md');
        console.log(`Saving report to: ${outputPath}`);
        (0, file_1.saveMarkdown)(outputPath, markdown);
        console.log('Done!');
    }
    catch (error) {
        console.error('Error:', error instanceof Error ? error.message : error);
        process.exit(1);
    }
});
program
    .command('composite')
    .description('Generate composite Human Design report')
    .argument('<person1>', 'Person 1 ID or profile path')
    .argument('<person2>', 'Person 2 ID or profile path')
    .option('-l, --language <lang>', 'Language for the report', 'zh-TW')
    .action(async (person1Arg, person2Arg, options) => {
    try {
        const profilePath1 = resolveProfilePath(person1Arg);
        const profilePath2 = resolveProfilePath(person2Arg);
        const p1 = processProfile(profilePath1);
        const p2 = processProfile(profilePath2);
        const request = {
            person1BirthDateTimeUtc: p1.birthDateTimeUtc,
            person2BirthDateTimeUtc: p2.birthDateTimeUtc,
            person1Name: p1.profile['basic-info'].name,
            person1Gender: p1.profile['basic-info'].gender,
            person1TimezoneOffset: p1.timezoneOffset,
            person1LocationName: p1.locationName,
            person2Name: p2.profile['basic-info'].name,
            person2Gender: p2.profile['basic-info'].gender,
            person2TimezoneOffset: p2.timezoneOffset,
            person2LocationName: p2.locationName,
            language: options.language
        };
        console.log('Calling API with request:', JSON.stringify(request, null, 2));
        const markdown = await (0, api_1.calculateComposite)(request);
        // Determine output path
        const id1 = p1.profile.id || 'p1';
        const id2 = p2.profile.id || 'p2';
        const compositeDirName = `${id1}-${id2}`;
        const outputDir = path.join(process.cwd(), 'data', 'composites', compositeDirName);
        const outputPath = path.join(outputDir, 'chart.md');
        console.log(`Saving report to: ${outputPath}`);
        (0, file_1.saveMarkdown)(outputPath, markdown);
        console.log('Done!');
    }
    catch (error) {
        console.error('Error:', error instanceof Error ? error.message : error);
        process.exit(1);
    }
});
program.parse();
