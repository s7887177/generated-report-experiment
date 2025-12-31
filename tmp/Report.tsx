import { useEffect, useRef } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Separator,
  Button,
} from '@src/components/ui';

export function Report({ formData }: { formData: any }) {
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to this component when it mounts
    if (reportRef.current) {
      reportRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div ref={reportRef} className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader className="text-center bg-white border-b">
            <CardTitle className="text-3xl text-gray-900">{formData.yourName} ❤️ {formData.partnerName}</CardTitle>
            <CardDescription className="text-lg text-gray-600 mt-2">
              專屬於你們的關係分析報告
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-12 pt-8 bg-white">

            {/* 開場：從問題出發 */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900">給你們的一封信</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {formData.yourName} 和 {formData.partnerName}，讀這份報告前，請先放下「誰對誰錯」的執著。
              </p>
              <p className="text-gray-700 leading-relaxed">
                我看過太多像你們這樣深愛彼此，卻因為「看不懂對方的原廠設定」，
                而在無數個夜晚裡感到精疲力竭的伴侶。你們為小事反覆爭吵，一方急著溝通，另一方沈默逃避，
                不斷陷入同樣的循環。
              </p>
              <div className="bg-purple-50 border-l-4 border-purple-400 p-5 my-4">
                <p className="text-gray-800 leading-relaxed font-semibold">
                  你們的衝突不是因為愛得不夠。恰恰相反，是因為你們的「內在設計」存在著一些根本性的差異，
                  而這些差異在你們不理解的情況下，會放大成衝突。
                </p>
              </div>
              <p className="text-gray-700 leading-relaxed">
                這份報告會用一套叫做「人類圖」的系統來解釋這些差異。
                你可能沒聽過這個系統，沒關係，我會從頭解釋。重點不是背誦術語，
                而是讓你們真正理解<strong>「為什麼會這樣」</strong>以及<strong>「該怎麼辦」</strong>。
              </p>
            </div>


          <Separator />

          {/* 什麼是人類圖 */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">人類圖是什麼？</h2>
            <p className="text-gray-700 leading-relaxed">
              想像一下，你的手機出廠時有一份「使用說明書」，告訴你這支手機的處理器速度、電池容量、
              適合什麼樣的使用方式。人類圖就像是人的「使用說明書」。
            </p>
            <p className="text-gray-700 leading-relaxed">
              它根據你出生的那一刻——日期、時間、地點——計算出你天生的「能量設計」。
              這個設計決定了你如何做決定、如何與人互動、什麼樣的節奏最適合你。
            </p>
            <div className="bg-blue-50 border-l-4 border-blue-400 p-5 my-4">
              <p className="text-gray-800 leading-relaxed">
                <strong>關鍵是：</strong>每個人的設計都不一樣。就像有些手機適合打遊戲，有些適合拍照，
                都很好，只是「功能設計」不同。你們的問題不是誰對誰錯，而是兩個「不同設計」的人，
                一直用錯誤的方式在互動。
              </p>
            </div>
          </div>

          <Separator />

          {/* 類型的解釋 */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">第一個關鍵：你們的「類型」不同</h2>
            <p className="text-gray-700 leading-relaxed">
              在人類圖裡，所有人分成 5 種「類型」（Type）。類型決定了你的基本運作方式——
              就像汽車分成轎車、卡車、機車，雖然都是交通工具，但運作邏輯完全不同。
            </p>
            <p className="text-gray-700 leading-relaxed">
              我們先來看看你們各自是什麼類型，以及這個類型的人天生是怎麼運作的。
            </p>
          </div>

          <Separator />

          {/* 小雅的類型分析 */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {formData.yourName} 的類型：顯示生產者（Manifesting Generator）
              </h2>
              <p className="text-gray-600 italic">約佔全球人口 33%</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800">這是什麼意思？</h3>
              <p className="text-gray-700 leading-relaxed">
                顯示生產者是「生產者」（Generator）的一個變形。想像一輛<strong>跑車</strong>：
                引擎非常強大（有持續的能量），而且速度很快（想到就想馬上做）。
              </p>
              <p className="text-gray-700 leading-relaxed">
                {formData.yourName}，妳的能量系統設計成<strong>「快速反應、快速執行」</strong>。
                當妳對某件事有感覺時，妳的身體會給妳一股很強的推力，讓妳想要「現在就動手做」。
              </p>

              <div className="bg-gray-50 p-5 rounded border border-gray-200">
                <h4 className="font-bold text-gray-800 mb-3">這在日常生活中怎麼表現？</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">•</span>
                    <span>妳做事的速度很快，常常同時在想好幾件事</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">•</span>
                    <span>當妳想到一個點子時，妳會馬上想要開始執行</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">•</span>
                    <span>妳不喜歡等待，覺得「拖延」就是在浪費時間</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">•</span>
                    <span>妳常常邊做邊修正，不需要把所有細節都想清楚才開始</span>
                  </li>
                </ul>
              </div>

              <div className="bg-red-50 border-l-4 border-red-400 p-5">
                <h4 className="font-bold text-gray-800 mb-3">但這會在關係中造成什麼問題？</h4>
                <p className="text-gray-700 leading-relaxed mb-3">
                  因為妳的節奏很快，當 {formData.partnerName} 的節奏跟不上時，妳會覺得：
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">•</span>
                    <span>「他為什麼這麼慢？」</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">•</span>
                    <span>「他是不是不在乎這件事？」</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">•</span>
                    <span>「為什麼他不能現在就給我答案？」</span>
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mt-3">
                  <strong>真相是：</strong>不是他不在乎，而是他的設計本來就需要更多時間。
                  妳的「快」和他的「慢」，都是天生的設計，不是誰的錯。
                </p>
              </div>
            </div>
          </div>

          <Separator />

          {/* 阿明的類型分析 */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {formData.partnerName} 的類型：投射者（Projector）
              </h2>
              <p className="text-gray-600 italic">約佔全球人口 20%</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800">這是什麼意思？</h3>
              <p className="text-gray-700 leading-relaxed">
                投射者不是「跑車」，而是<strong>「導航系統」</strong>。
                他們天生擅長看見「系統裡哪裡可以改進」、「怎麼做會更有效率」。
                但關鍵是：他們不是設計來「一直衝、一直做」的。
              </p>
              <p className="text-gray-700 leading-relaxed">
                {formData.partnerName}，你的能量系統設計成<strong>「觀察、等待、引導」</strong>。
                你需要別人先「邀請」你參與，而不是自己主動發起。這不是被動，這是你的設計方式。
              </p>

              <div className="bg-gray-50 p-5 rounded border border-gray-200">
                <h4 className="font-bold text-gray-800 mb-3">這在日常生活中怎麼表現？</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">•</span>
                    <span>你常常能看出「這件事這樣做會更好」</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">•</span>
                    <span>但你不會馬上行動，你需要時間觀察、思考</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">•</span>
                    <span>當別人「問你意見」時，你會很有想法，但如果沒人問，你可能保持沈默</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">•</span>
                    <span>你的能量不是「持續輸出」的，你需要休息來充電</span>
                  </li>
                </ul>
              </div>

              <div className="bg-red-50 border-l-4 border-red-400 p-5">
                <h4 className="font-bold text-gray-800 mb-3">但這會在關係中造成什麼問題？</h4>
                <p className="text-gray-700 leading-relaxed mb-3">
                  當 {formData.yourName} 用她的「快節奏」逼近時，你會覺得：
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">•</span>
                    <span>「她為什麼這麼急？我需要時間想」</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">•</span>
                    <span>「我還沒準備好，但她已經在推我了」</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">•</span>
                    <span>「我想說『等一下』，但她會覺得我不在乎」</span>
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mt-3">
                  <strong>真相是：</strong>你的沈默不是冷漠，而是你的系統正在「處理資訊」。
                  妳們的節奏差異，才是衝突的根源。
                </p>
              </div>
            </div>
          </div>

          <Separator />

          <Separator />

          {/* 通道的概念解釋 */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">第二個關鍵：你們身上的「通道」</h2>
            <p className="text-gray-700 leading-relaxed">
              如果「類型」是你這個人的「大分類」（跑車 vs 導航系統），那「通道」就是你身上的「特殊功能」。
            </p>
            <p className="text-gray-700 leading-relaxed">
              想像你的身體是一台機器，裡面有很多「能量流動的管道」。
              有些人天生某條管道是「接通」的（有能量流過），有些人則是「斷開」的（沒有能量）。
              <strong>接通的通道，會形成你的「固定特質」</strong>——這是你一輩子都會有的行為模式。
            </p>
            <p className="text-gray-700 leading-relaxed">
              你們身上各有一些接通的通道，正是這些通道，造成了你們的衝突。讓我們一條一條來看。
            </p>
          </div>

          <Separator />

          {/* 20-34 通道 */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {formData.yourName} 身上的「20-34 通道」
              </h2>
              <p className="text-gray-600 italic">通道名稱：當下的行動力</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800">這條通道是什麼？</h3>
              <p className="text-gray-700 leading-relaxed">
                這條通道連接你身體裡的兩個「中心」（能量點）：一個叫「喉嚨中心」（表達、行動），
                一個叫「薦骨中心」（生命力、動力）。
              </p>
              <p className="text-gray-700 leading-relaxed">
                當這條通道接通時，代表你的「想法」可以直接連到「行動」，中間幾乎沒有延遲。
                就像電燈開關，一按就亮，非常即時。
              </p>

              <div className="bg-gray-50 p-5 rounded border border-gray-200">
                <h4 className="font-bold text-gray-800 mb-3">這對 {formData.yourName} 來說意味著什麼？</h4>
                <p className="text-gray-700 leading-relaxed mb-3">
                  {formData.yourName}，當妳有一個想法（「我想討論這件事」），妳的喉嚨中心會<strong>立刻</strong>想要表達，
                  而妳的薦骨中心會給妳一股強大的能量，讓妳「現在就要行動」。
                </p>
                <p className="text-gray-700 leading-relaxed">
                  這不是妳故意的，這是妳的設計。妳天生就是「想到→馬上做」的人。
                </p>
              </div>

              <div className="bg-red-50 border-l-4 border-red-400 p-5">
                <h4 className="font-bold text-gray-800 mb-3">但這為什麼會造成衝突？</h4>
                <p className="text-gray-700 leading-relaxed mb-3">
                  當你們吵架時，{formData.yourName} 妳的 20-34 通道會瞬間啟動：
                </p>
                <div className="bg-white p-4 rounded border border-red-200 mb-3">
                  <p className="text-gray-700 leading-relaxed font-semibold mb-2">
                    妳的內在對話：
                  </p>
                  <p className="text-gray-600 italic">
                    「{formData.partnerName} 剛才那句話讓我很不舒服。我<strong>現在</strong>就想把這件事講清楚！
                    如果我現在不說，這個結會一直在那裡！」
                  </p>
                </div>
                <p className="text-gray-700 leading-relaxed mb-3">
                  於是妳馬上開口，想要「溝通」。但對 {formData.partnerName} 來說，
                  妳的能量太強、太急、太逼人了。他感覺到的不是「溝通」，而是「攻擊」。
                </p>
                <p className="text-gray-700 leading-relaxed">
                  <strong>關鍵理解：</strong>妳以為妳在「解決問題」，但妳的能量正在「製造更大的問題」。
                </p>
              </div>

              <div className="bg-green-50 border-l-4 border-green-400 p-5">
                <h4 className="font-bold text-gray-800 mb-3">那該怎麼辦？</h4>
                <p className="text-gray-700 leading-relaxed mb-3">
                  妳不需要「改變」妳的設計，但妳需要學會<strong>「延遲執行」</strong>。
                </p>
                <p className="text-gray-700 leading-relaxed">
                  當妳覺得「我現在就要說」的時候，這是妳的 20-34 通道在運作。
                  告訴自己：「這個衝動是真實的，但我可以等 20 分鐘再執行。」
                  離開現場，去散步、聽音樂、做別的事。等那股「必須馬上說」的能量退去後，
                  再回來跟 {formData.partnerName} 溝通。這時妳的話語才會有建設性。
                </p>
              </div>
            </div>
          </div>

          <Separator />

          {/* 情緒中心概念 + 59-6 通道 */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {formData.yourName} 身上的「59-6 通道」
              </h2>
              <p className="text-gray-600 italic">通道名稱：親密與情緒連結</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800">先解釋一個概念：情緒中心</h3>
              <p className="text-gray-700 leading-relaxed">
                在人類圖裡，有一個叫「情緒中心」（Solar Plexus）的能量點，它負責你的情緒、感受、親密感。
              </p>
              <p className="text-gray-700 leading-relaxed">
                有些人的情緒中心是「啟動」的（有顏色的），代表他們有固定的情緒波動，
                就像海浪一樣會高會低。<strong>{formData.yourName}，妳的情緒中心是啟動的。</strong>
              </p>
              <p className="text-gray-700 leading-relaxed">
                有些人的情緒中心是「空白」的（沒有顏色），代表他們本身沒有固定的情緒起伏，
                但會「吸收」別人的情緒，像海綿一樣。<strong>{formData.partnerName}，你的情緒中心是空白的。</strong>
              </p>
              <p className="text-gray-700 leading-relaxed">
                這個差異非常重要，我們待會會看到它如何影響你們。先來看 59-6 通道。
              </p>

              <div className="mt-6 space-y-4">
                <h3 className="text-xl font-bold text-gray-800">59-6 通道是什麼？</h3>
                <p className="text-gray-700 leading-relaxed">
                  這條通道連接「薦骨中心」和「情緒中心」，它的功能是<strong>「創造親密感」</strong>。
                </p>
                <p className="text-gray-700 leading-relaxed">
                  {formData.yourName}，妳有這條通道，代表妳天生渴望與伴侶有深度的情感連結。
                  妳希望你們是「緊密」的、「互相理解」的、「沒有秘密」的。
                </p>
              </div>

              <div className="bg-gray-50 p-5 rounded border border-gray-200">
                <h4 className="font-bold text-gray-800 mb-3">這聽起來很好啊，哪裡有問題？</h4>
                <p className="text-gray-700 leading-relaxed mb-3">
                  問題在於：<strong>這條通道也會讓妳的情緒穿透力變得非常強。</strong>
                </p>
                <p className="text-gray-700 leading-relaxed">
                  當妳開心時，{formData.partnerName} 會被妳的開心感染，覺得很幸福。
                  但當妳難過、焦慮、憤怒時，妳的情緒會像一道「電流」，直接傳到 {formData.partnerName} 身上。
                </p>
              </div>

              <div className="bg-red-50 border-l-4 border-red-400 p-5">
                <h4 className="font-bold text-gray-800 mb-3">為什麼 {formData.partnerName} 會「受不了」？</h4>
                <p className="text-gray-700 leading-relaxed mb-3">
                  記得我們說過，{formData.partnerName} 的情緒中心是「空白」的嗎？
                  這代表他本身沒有固定的情緒起伏，但他會<strong>「放大」接收到的情緒</strong>。
                </p>
                <div className="bg-white p-4 rounded border border-red-200 mb-3">
                  <p className="text-gray-700 leading-relaxed font-semibold mb-2">
                    實際發生的事：
                  </p>
                  <p className="text-gray-600 mb-2">
                    • {formData.yourName} 因為一件事生氣了（情緒強度：30%）
                  </p>
                  <p className="text-gray-600 mb-2">
                    • 妳的 59-6 通道把這個情緒「傳」給 {formData.partnerName}
                  </p>
                  <p className="text-gray-600 mb-2">
                    • {formData.partnerName} 的空白情緒中心接收到後，<strong>放大成 200%</strong>
                  </p>
                  <p className="text-gray-600">
                    • 他感覺到的不是「30% 的生氣」，而是「200% 的巨大壓力」
                  </p>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  這就是為什麼他會沈默、逃避、關機。他不是不在乎，他是<strong>「過載」</strong>了。
                </p>
              </div>

              <div className="bg-green-50 border-l-4 border-green-400 p-5">
                <h4 className="font-bold text-gray-800 mb-3">給你們的建議</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-gray-800 font-semibold mb-2">{formData.yourName}：</p>
                    <p className="text-gray-700 leading-relaxed">
                      當妳情緒很強時，先離開 {formData.partnerName} 的視線。
                      不是因為妳錯了，而是因為妳的情緒會「傳染」給他。
                      等妳冷靜一點後，再回來溝通，他才接收得到妳的話。
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-800 font-semibold mb-2">{formData.partnerName}：</p>
                    <p className="text-gray-700 leading-relaxed">
                      當妳感覺到 {formData.yourName} 的情緒逼近時，不要硬撐。
                      告訴她：「我現在接收到太多情緒，需要 30 分鐘靜一靜。」
                      這不是拋棄她，而是保護你們兩個。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* 18-58 通道 */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {formData.partnerName} 身上的「18-58 通道」
              </h2>
              <p className="text-gray-600 italic">通道名稱：修正與優化</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800">這條通道是什麼？</h3>
              <p className="text-gray-700 leading-relaxed">
                {formData.partnerName}，你有一條連接「脾臟中心」（直覺）和「根部中心」（壓力、動力）的通道。
                這條通道的功能是<strong>「看出哪裡可以改進」</strong>。
              </p>
              <p className="text-gray-700 leading-relaxed">
                你天生有一雙「挑錯的眼睛」。你很容易看到「這裡不對」、「那裡可以更好」。
                這不是你故意的，這是你的設計讓你自動掃描環境，尋找「可以優化的地方」。
              </p>

              <div className="bg-gray-50 p-5 rounded border border-gray-200">
                <h4 className="font-bold text-gray-800 mb-3">這在日常生活中怎麼表現？</h4>
                <p className="text-gray-700 leading-relaxed mb-3">
                  你可能會忍不住指出：
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">•</span>
                    <span>「襪子應該放進洗衣籃，不是丟在地上」</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">•</span>
                    <span>「這個碗沒洗乾淨，這樣會有細菌」</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">•</span>
                    <span>「妳這樣做效率不高，應該先做 A 再做 B」</span>
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mt-3">
                  在你心裡，你是在「幫忙」，你是在「讓生活更好」。但...
                </p>
              </div>

              <div className="bg-red-50 border-l-4 border-red-400 p-5">
                <h4 className="font-bold text-gray-800 mb-3">在 {formData.yourName} 聽起來是什麼？</h4>
                <p className="text-gray-700 leading-relaxed mb-3">
                  她聽到的不是「建議」，而是<strong>「批評」</strong>：
                </p>
                <div className="bg-white p-4 rounded border border-red-200 mb-3">
                  <p className="text-gray-700 italic">
                    「他又在嫌我做得不夠好。」<br />
                    「他是不是覺得我很笨？」<br />
                    「我做什麼他都要挑剔。」
                  </p>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  然後她的 20-34 通道啟動（馬上想反擊），她的情緒中心被點燃（覺得被否定），
                  她的 59-6 通道把這個情緒傳給你，然後你們就吵起來了。
                </p>
              </div>

              <div className="bg-green-50 border-l-4 border-green-400 p-5">
                <h4 className="font-bold text-gray-800 mb-3">那該怎麼辦？</h4>
                <p className="text-gray-700 leading-relaxed mb-3">
                  {formData.partnerName}，你的「修正」能力是一種天賦，但你需要學會<strong>「等待被邀請」</strong>。
                </p>
                <p className="text-gray-700 leading-relaxed">
                  在指出問題前，先問一句：<br />
                  <strong className="text-green-900">「我看到一個狀況，妳現在想聽我的想法嗎？」</strong>
                </p>
                <p className="text-gray-700 leading-relaxed mt-3">
                  如果她說「不想」，那就等她準備好再說。這不是壓抑你，而是讓你的建議「在對的時機被聽見」。
                </p>
              </div>
            </div>
          </div>

          <Separator />

          <Separator />

          {/* 把所有拼图组合起来 */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">把所有拼圖組合起來：你們為什麼會這樣吵架？</h2>
            
            <p className="text-gray-700 leading-relaxed">
              現在你們已經理解了各自的「設計」，讓我們看看這些設計如何在日常生活中「碰撞」，
              創造出那個你們一再經歷的痛苦循環。
            </p>

            <div className="bg-gray-50 border border-gray-200 p-6 rounded">
              <h3 className="text-xl font-bold text-gray-800 mb-4">典型的爭吵劇本（拆解版）</h3>
              
              <div className="space-y-4">
                <div className="border-l-4 border-blue-400 pl-4">
                  <p className="text-sm text-gray-600 font-semibold mb-1">第一幕</p>
                  <p className="text-gray-700 leading-relaxed">
                    {formData.partnerName} 的 18-58 通道啟動，看到一個「可以改進」的地方，
                    出於好意指了出來：「襪子不要亂丟。」
                  </p>
                </div>

                <div className="border-l-4 border-red-400 pl-4">
                  <p className="text-sm text-gray-600 font-semibold mb-1">第二幕</p>
                  <p className="text-gray-700 leading-relaxed">
                    {formData.yourName} 的情緒中心被觸發（覺得被否定），
                    20-34 通道瞬間啟動（想要立刻回應），
                    能量衝上喉嚨：「我有在收啊！你為什麼一直挑我毛病？」
                  </p>
                </div>

                <div className="border-l-4 border-purple-400 pl-4">
                  <p className="text-sm text-gray-600 font-semibold mb-1">第三幕</p>
                  <p className="text-gray-700 leading-relaxed">
                    {formData.yourName} 的 59-6 通道把這個情緒「傳」給 {formData.partnerName}，
                    他的空白情緒中心接收後放大成 200%。
                    他感覺到的是「巨大的情緒攻擊」，於是啟動防禦機制：沈默、關機。
                  </p>
                </div>

                <div className="border-l-4 border-orange-400 pl-4">
                  <p className="text-sm text-gray-600 font-semibold mb-1">第四幕</p>
                  <p className="text-gray-700 leading-relaxed">
                    {formData.yourName} 看到 {formData.partnerName} 沈默，覺得「他不在乎我的感受」，
                    情緒更強烈，20-34 通道繼續推動：「你說話啊！為什麼每次都這樣？」
                  </p>
                </div>

                <div className="border-l-4 border-gray-400 pl-4">
                  <p className="text-sm text-gray-600 font-semibold mb-1">結局</p>
                  <p className="text-gray-700 leading-relaxed">
                    {formData.partnerName} 完全過載，可能說出更傷人的話（「妳就是愛吵」），
                    或者直接離開房間。{formData.yourName} 覺得被拋棄，更加憤怒和受傷。
                    兩個人都覺得對方不理解自己。
                  </p>
                </div>
              </div>

              <div className="mt-6 bg-white p-4 rounded border border-purple-200">
                <p className="text-gray-800 leading-relaxed font-semibold">
                  看出問題了嗎？整個過程中，沒有人是「壞人」。你們只是在按照各自的設計運作，
                  但這些設計在沒有覺察的情況下，會創造出一個「互相傷害」的循環。
                </p>
              </div>
            </div>
          </div>

          <Separator />

          {/* 具體行動方案 */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">你們可以這樣做</h2>
            
            <p className="text-gray-700 leading-relaxed">
              理解了問題，下一步就是改變。這不需要你們「改變個性」，只需要學會<strong>「在對的時機、用對的方式」</strong>互動。
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="border border-blue-200 rounded p-5 bg-blue-50">
                <h3 className="text-lg font-bold text-blue-900 mb-3">{formData.yourName} 的行動清單</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="mr-2 mt-1 text-blue-600">1.</span>
                    <span>當妳覺得「我現在就要說」時，先離開現場 20 分鐘</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1 text-blue-600">2.</span>
                    <span>告訴自己：「這個衝動是真的，但我可以等會兒再說」</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1 text-blue-600">3.</span>
                    <span>當情緒很強時，用「非語言」的方式表達（擁抱、握手），而不是馬上講話</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1 text-blue-600">4.</span>
                    <span>理解：{formData.partnerName} 的慢不是不在乎，而是他的設計需要時間</span>
                  </li>
                </ul>
              </div>

              <div className="border border-pink-200 rounded p-5 bg-pink-50">
                <h3 className="text-lg font-bold text-pink-900 mb-3">{formData.partnerName} 的行動清單</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="mr-2 mt-1 text-pink-600">1.</span>
                    <span>在給建議前，先問：「妳現在想聽我的想法嗎？」</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1 text-pink-600">2.</span>
                    <span>當感覺到情緒逼近時，說：「我需要 30 分鐘靜一靜，我會回來」</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1 text-pink-600">3.</span>
                    <span>不要硬撐，承認自己「接收到太多情緒」是可以的</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1 text-pink-600">4.</span>
                    <span>理解：{formData.yourName} 的急不是在逼你，而是她的設計就是快節奏</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-green-50 border-l-4 border-green-500 p-5">
              <h3 className="text-lg font-bold text-green-900 mb-3">今晚的實驗</h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                讀完這份報告後，找一個安靜的時間，兩個人坐下來。不要討論問題，不要計劃未來。
              </p>
              <p className="text-gray-700 leading-relaxed">
                {formData.yourName} 主動牽 {formData.partnerName} 的手，安靜地坐著，什麼都不說，只是感受彼此的存在。
                5 分鐘就好。這會讓你們重新連結，而不被「語言」和「情緒」干擾。
              </p>
            </div>
          </div>

          <Separator />

          {/* 免費報告結尾 */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">這只是冰山一角</h2>
            <p className="text-gray-700 leading-relaxed">
              看到這裡，你們可能第一次真正理解了——<strong>原來我們沒有錯，只是設計不同</strong>。
            </p>
            <p className="text-gray-700 leading-relaxed">
              這份免費報告解釋了你們的「類型」和「關鍵通道」，但人類圖的完整分析還包括：
            </p>
            <ul className="space-y-2 text-gray-700 ml-6">
              <li className="flex items-start">
                <span className="mr-2 mt-1">•</span>
                <span><strong>內在權威：</strong>你們如何做重大決定（結婚、買房、換工作）？為什麼一個需要「等情緒平穩」，另一個靠「瞬間直覺」？</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 mt-1">•</span>
                <span><strong>其他通道與閘門：</strong>你們還有哪些「隱藏的」互動模式？哪些地方會特別有火花或火藥？</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 mt-1">•</span>
                <span><strong>開放中心分析：</strong>除了情緒中心，你們還有哪些「空白」的地方容易被對方影響？</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 mt-1">•</span>
                <span><strong>50+ 對話範例：</strong>在具體情境下（討論金錢、規劃週末、處理家務），該怎麼說才不會踩雷？</span>
              </li>
            </ul>
          </div>

          <Separator />

          {/* 付費內容預覽 - 簡化版 */}
          <div className="relative">
            <div className="opacity-40 pointer-events-none select-none space-y-6">
              <div className="border border-gray-200 rounded p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  完整報告預覽：內在權威章節
                </h3>
                <p className="text-gray-600 mb-3">
                  {formData.yourName} 的情緒權威 vs {formData.partnerName} 的脾臟權威
                </p>
                <p className="text-gray-600">
                  小雅，妳的內在權威是「情緒權威」，這意味著妳做任何重要決定前，
                  都需要經歷一個完整的情緒波動週期...
                </p>
              </div>

              <div className="border border-gray-200 rounded p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  完整報告預覽：對話範例庫
                </h3>
                <p className="text-gray-600">
                  情境 1：當小雅想討論未來規劃時...<br/>
                  情境 2：當阿明需要獨處空間時...<br/>
                  情境 3：處理金錢分配的衝突時...
                </p>
              </div>
            </div>

            {/* 購買覆蓋層 - 簡化版 */}
            <div className="absolute inset-0 flex items-center justify-center bg-white/80">
              <Card className="shadow-lg max-w-lg border-2 border-purple-300">
                <CardHeader className="text-center border-b bg-gray-50">
                  <div className="mb-2">
                    <span className="inline-block bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      限時優惠
                    </span>
                  </div>
                  <CardTitle className="text-2xl mb-2">解鎖完整分析報告</CardTitle>
                  <CardDescription className="text-base">
                    15,000 字深度分析 + 50+ 實戰對話範例
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  <div className="text-center bg-yellow-50 border border-yellow-200 rounded p-4">
                    <p className="text-3xl font-bold text-gray-900">NT$ 999</p>
                    <p className="text-sm text-gray-600 line-through">原價 NT$ 2,999</p>
                  </div>

                  <div className="text-sm text-gray-700 bg-blue-50 border border-blue-200 rounded p-4">
                    <strong>想想看：</strong>一次伴侶諮商 NT$ 2,500，
                    這份報告可以終身使用。如果能避免一次大吵架，值不值得？
                  </div>

                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start">
                      <span className="mr-2">✓</span>
                      <span>完整 4 章節深度分析（15,000+ 字）</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">✓</span>
                      <span>50+ 具體對話範例</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">✓</span>
                      <span>電磁連結地圖與衝突熱點分析</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">✓</span>
                      <span>長期關係潛力評估</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">✓</span>
                      <span>終身隨時查閱</span>
                    </li>
                  </ul>

                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-6">
                    立即購買完整報告（NT$ 999）
                  </Button>

                  <div className="flex justify-center gap-4 text-xs text-gray-600">
                    <span>🔒 安全付款</span>
                    <span>💯 7 天退款保證</span>
                    <span>⚡ 即時查看</span>
                  </div>

                  <div className="text-xs text-gray-600 bg-green-50 border border-green-200 rounded p-3">
                    <strong>100% 滿意保證：</strong>
                    如果看完後覺得沒有幫助，7 天內無條件全額退款。
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <Separator className="my-8" />

          {/* 用戶見證 - 簡化版 */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900 text-center">
              已經幫助 1,000+ 對情侶改善關係
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border border-gray-200 rounded p-4 bg-white">
                <div className="text-yellow-500 mb-2">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-700 text-sm leading-relaxed mb-2">
                  「看完報告那晚，我們第一次沒有吵架就解決了問題。
                  原來他不是不愛我，只是他的能量真的需要時間。」
                </p>
                <p className="text-xs text-gray-500">— 佳怡，28 歲</p>
              </div>
              <div className="border border-gray-200 rounded p-4 bg-white">
                <div className="text-yellow-500 mb-2">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-700 text-sm leading-relaxed mb-2">
                  「這份報告比三個月的伴侶諮商還有用。它直接告訴我們為什麼會這樣和該怎麼做。」
                </p>
                <p className="text-xs text-gray-500">— 宇哲，32 歲</p>
              </div>
            </div>
          </div>

        </CardContent>
      </Card>
    </div>
    </div >
  );
}
