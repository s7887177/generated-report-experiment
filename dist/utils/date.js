"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUtcDateTime = exports.parseTimezoneOffset = void 0;
const dayjs_1 = __importDefault(require("dayjs"));
const utc_1 = __importDefault(require("dayjs/plugin/utc"));
const timezone_1 = __importDefault(require("dayjs/plugin/timezone"));
const customParseFormat_1 = __importDefault(require("dayjs/plugin/customParseFormat"));
dayjs_1.default.extend(utc_1.default);
dayjs_1.default.extend(timezone_1.default);
dayjs_1.default.extend(customParseFormat_1.default);
const parseTimezoneOffset = (timezoneStr) => {
    // timezoneStr format example: "+08:00" or "-05:00"
    const sign = timezoneStr.startsWith('-') ? -1 : 1;
    const [hours, minutes] = timezoneStr.replace(/[+-]/, '').split(':').map(Number);
    return sign * (hours + (minutes / 60));
};
exports.parseTimezoneOffset = parseTimezoneOffset;
const getUtcDateTime = (date, time, timezoneStr) => {
    // Combine date and time
    const dateTimeStr = `${date}T${time}${timezoneStr}`;
    return (0, dayjs_1.default)(dateTimeStr).utc().format();
};
exports.getUtcDateTime = getUtcDateTime;
