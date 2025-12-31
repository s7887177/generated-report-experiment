import React, { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Separator,
  Calendar,
  Button,
  Input,
  Label
} from '@src/components/ui';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@src/lib/utils';
import { Report } from './Report';
import useColorMode from '@src/client/hooks/useColorMode';
interface FormData {
  yourName: string;
  yourBirthDate: Date | undefined;
  yourBirthTime: string;
  yourBirthPlace: string;
  partnerName: string;
  partnerBirthDate: Date | undefined;
  partnerBirthTime: string;
  partnerBirthPlace: string;
}

const CampaignExamplePage = () => {
  const [showReport, setShowReport] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    yourName: '小雅',
    yourBirthDate: new Date('1990-05-15'),
    yourBirthTime: '14:30',
    yourBirthPlace: '台北',
    partnerName: '阿明',
    partnerBirthDate: new Date('1988-08-22'),
    partnerBirthTime: '09:20',
    partnerBirthPlace: '高雄',
  });
  const [colorMode, setColorMode] = useColorMode();
  useEffect(() => {
    const isInLightMode = colorMode === "light";
    const sourceColorMode = isInLightMode ? "dark" : "light";
    if (typeof setColorMode === 'function') {
      setColorMode('light');
    }
    return () => {
      if (typeof setColorMode === 'function') {
        setColorMode(sourceColorMode);
      }
    }
  })
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // 模擬 5 秒的計算時間
    setTimeout(() => {
      setIsLoading(false);
      setShowReport(true);

    }, 1000);
  };

  const handleUnknownTime = (person: 'your' | 'partner') => {
    if (person === 'your') {
      setFormData({ ...formData, yourBirthTime: '12:00' });
    } else {
      setFormData({ ...formData, partnerBirthTime: '12:00' });
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-purple-50 via-pink-50 to-white">
      {/* Hero Section - 故事式開場 */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 leading-tight">
            你和另一半老是吵架，感覺不被理解？<br />
            <span className="text-purple-600">也許是你們人類圖能量不合！</span>
          </h1>
        </div>

        {/* 故事化痛點 */}
        <Card className="mb-12 shadow-xl border-2 border-purple-100 bg-gray-900">
          <CardContent className="pt-6">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-200 leading-relaxed mb-4">
                凌晨兩點，小雅又一次坐在床邊哭泣。剛才的爭吵起因很簡單——她想跟男友討論週末要去哪裡玩，
                但男友卻說「你決定就好」。這句話聽起來很體貼，但小雅知道，如果她真的決定了，男友事後一定會說「我其實不想去」。
              </p>
              <p className="text-gray-200 leading-relaxed mb-4">
                這已經是這個月第五次類似的爭吵了。每次都是同樣的模式：小雅想要討論，
                但男友總是迴避、敷衍，最後又在事後抱怨。小雅開始懷疑：<strong className='text-gray-200'>「我們真的適合嗎？為什麼我說什麼他都聽不懂？」</strong>
              </p>
              <p className="text-gray-200 leading-relaxed mb-4">
                她試過了所有方法：看感情書籍、聽 Podcast、甚至去上了溝通課程。但每次的結論都是「你們要多溝通」——
                可是他們已經溝通到筋疲力盡了，問題依然存在。
              </p>
              <div className="bg-linear-to-r from-purple-100 to-pink-100 p-6 rounded-lg mt-6">
                <p className="text-xl font-semibold text-purple-900 mb-2">
                  真相是：不是你們不夠努力，而是你們根本「說著不同的語言」。
                </p>
                <p className="text-gray-800">
                  你們的<strong>能量類型、決策模式、溝通節奏</strong>從出生那刻起就註定不同。
                  表面上像是在說同一種語言，實際溝通起來，卻更像一個說英文、一個說日文——沒有「翻譯方式」，當然會不斷出錯。
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 痛點清單 */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card className="border-l-4 border-l-red-500">
            <CardHeader>
              <CardTitle className="text-xl">😤 你是不是也常常...</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2">❌</span>
                  <span>覺得對方「完全聽不懂我在說什麼」</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">❌</span>
                  <span>同一件事吵了 100 次，還是沒有結論</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">❌</span>
                  <span>懷疑自己是不是選錯人了</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">❌</span>
                  <span>想要分手但又捨不得，陷入無限循環</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader>
              <CardTitle className="text-xl">🤯 更糟的是...</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2">😔</span>
                  <span>每次溝通都像在吵架，身心俱疲</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">😔</span>
                  <span>開始懷疑自己是不是「不值得被愛」</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">😔</span>
                  <span>朋友都說你們看起來很好，但只有你知道有多痛苦</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">😔</span>
                  <span>害怕再這樣下去，真的會失去這段關係</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
        {/* 解決方案 */}
        <Card className="mb-12 shadow-2xl border-4 border-purple-200 bg-linear-to-br from-purple-50 to-pink-50">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl mb-2">
              💡 你需要的不是更多溝通，而是一份「關係使用說明書」
            </CardTitle>
            <CardDescription className="text-lg text-gray-700">
              這份合盤分析，會直接給出<b className='text-bold'>專屬於你們</b>的答案：<br />
              <span className='text-xl'> 哪裡<b className='text-bold'>一定會卡、該怎麼避、怎麼說才不會再吵</b></span>
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-6">

              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-xl font-bold mb-3 text-purple-700">
                  🎯 直接標出「你們一定會吵的地方」
                </h3>
                <p className="text-gray-700">不再用「個性不合」這種模糊說法。你會清楚看到——</p>
                <p className="text-gray-700 mt-2">是誰需要<strong>空間來整理自己</strong>，誰又把<strong>安靜當成距離</strong>。</p>
                <p className="text-gray-700 mt-2">你會第一次發現——<strong>很多爭吵，其實在發生前就已經註定。</strong></p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-xl font-bold mb-3 text-purple-700">
                  💬 告訴你「這種話，什麼時候說才有用」
                </h3>
                <p className="text-gray-700">
                  不是叫你「好好講」，而是直接告訴你<strong>什麼時機、用什麼方式、提前多久、怎麼開口，成功率最高</strong>。
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-xl font-bold mb-3 text-purple-700">
                  ✨ 讓你知道：這段關係值不值得努力
                </h3>
                <p className="text-gray-700">除了衝突點，你也會看到你們<strong>真正能互補、能走長遠的地方</strong>。</p>
                {/* <p className="text-gray-700 mt-2">有些關係，不是不合，而是用錯了方式去相處。</p> */}
                <p className="text-gray-700 mt-2">
                  這份報告的目的，不是留住任何一段關係，
                  而是讓你們<strong>清楚認識</strong>彼此，<strong>不用再猜</strong>。
                </p>
              </div>

            </div>
          </CardContent>
        </Card>

        {/* 免費試算強調 */}
        <div className="text-center mb-8">
          <div className="inline-block bg-linear-to-r from-yellow-400 to-orange-400 text-white px-8 py-4 rounded-full text-2xl font-bold shadow-lg transform hover:scale-105 transition-transform">
            🎁 完全免費試算！無需信用卡
          </div>
        </div>

        {/* 表單或Loading狀態 */}
        {!isLoading ? (
          <Card className="shadow-2xl border-4 border-purple-300">
            <CardHeader className="text-center bg-linear-to-r from-purple-100 to-pink-100">
              <CardTitle className="text-3xl font-bold text-purple-700">開始你的免費分析</CardTitle>
              <CardDescription className="text-lg text-gray-700">
                只需要基本資料，2 分鐘就能看到你們的能量密碼
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* 你的資料 */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-purple-700 flex items-center">
                    <span className="bg-purple-700 text-white rounded-full w-8 h-8 flex items-center justify-center mr-2">1</span>
                    你的資料
                  </h3>
                  <div className="grid gap-4">
                    <div>
                      <Label htmlFor="yourName">姓名或暱稱</Label>
                      <Input
                        id="yourName"
                        placeholder="例如：小雅"
                        value={formData.yourName}
                        onChange={(e) => setFormData({ ...formData, yourName: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label>出生日期</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              'w-full justify-start text-left font-normal',
                              !formData.yourBirthDate && 'text-muted-foreground'
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {formData.yourBirthDate ? format(formData.yourBirthDate, 'yyyy-MM-dd') : '選擇日期'}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={formData.yourBirthDate}
                            onSelect={(date) => setFormData({ ...formData, yourBirthDate: date })}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div>
                      <Label htmlFor="yourBirthTime">出生時間（選填，更準確）</Label>
                      <div className="flex gap-2">
                        <Input
                          id="yourBirthTime"
                          type="time"
                          placeholder="例如：14:30"
                          value={formData.yourBirthTime}
                          onChange={(e) => setFormData({ ...formData, yourBirthTime: e.target.value })}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => handleUnknownTime('your')}
                        >
                          不知道時間
                        </Button>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">不知道也沒關係，我們會用中午 12:00 計算</p>
                    </div>
                    <div>
                      <Label htmlFor="yourBirthPlace">出生地點（選填）</Label>
                      <Input
                        id="yourBirthPlace"
                        placeholder="例如：台北"
                        value={formData.yourBirthPlace}
                        onChange={(e) => setFormData({ ...formData, yourBirthPlace: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* 對方資料 */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-pink-700 flex items-center">
                    <span className="bg-pink-700 text-white rounded-full w-8 h-8 flex items-center justify-center mr-2">2</span>
                    對方的資料
                  </h3>
                  <p className="text-sm text-gray-600">如果不知道對方的資料，可以先空著，之後再補充</p>
                  <div className="grid gap-4">
                    <div>
                      <Label htmlFor="partnerName">姓名或暱稱</Label>
                      <Input
                        id="partnerName"
                        placeholder="例如：阿明"
                        value={formData.partnerName}
                        onChange={(e) => setFormData({ ...formData, partnerName: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>出生日期</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              'w-full justify-start text-left font-normal',
                              !formData.partnerBirthDate && 'text-muted-foreground'
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {formData.partnerBirthDate ? format(formData.partnerBirthDate, 'yyyy-MM-dd') : '選擇日期'}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={formData.partnerBirthDate}
                            onSelect={(date) => setFormData({ ...formData, partnerBirthDate: date })}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div>
                      <Label htmlFor="partnerBirthTime">出生時間（選填）</Label>
                      <div className="flex gap-2">
                        <Input
                          id="partnerBirthTime"
                          type="time"
                          placeholder="例如：09:15"
                          value={formData.partnerBirthTime}
                          onChange={(e) => setFormData({ ...formData, partnerBirthTime: e.target.value })}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => handleUnknownTime('partner')}
                        >
                          不知道時間
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="partnerBirthPlace">出生地點（選填）</Label>
                      <Input
                        id="partnerBirthPlace"
                        placeholder="例如：高雄"
                        value={formData.partnerBirthPlace}
                        onChange={(e) => setFormData({ ...formData, partnerBirthPlace: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <Button type="submit" className="w-full text-xl py-6" size="lg">
                  🎯 立即免費生成我們的合盤報告
                </Button>

                <p className="text-center text-sm text-gray-500">
                  你的隱私絕對安全，我們不會分享你的個人資料
                </p>
              </form>
            </CardContent>
          </Card>
        ) : (
          <Card className="shadow-2xl border-4 border-purple-300">
            <CardContent className="py-20">
              <div className="text-center space-y-6">
                <div className="flex justify-center">
                  <div className="relative">
                    <div className="w-24 h-24 border-8 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-3xl">✨</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-purple-700">正在計算你們的人類圖...</h3>
                  <p className="text-gray-600">AI 正在分析你們的出生資訊</p>
                  <p className="text-sm text-gray-500">這需要幾秒鐘的時間</p>
                </div>
                <div className="flex justify-center gap-2 mt-6">
                  <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 信任建立 */}
        {!isLoading && (
          <div className="mt-12 text-center space-y-4">
            <div className="flex justify-center gap-8 text-gray-600">
              <div className="flex items-center">
                <span className="text-2xl mr-2">🔒</span>
                <span>資料加密保護</span>
              </div>
              <div className="flex items-center">
                <span className="text-2xl mr-2">⚡</span>
                <span>即時生成報告</span>
              </div>
              <div className="flex items-center">
                <span className="text-2xl mr-2">💯</span>
                <span>已幫助 1000+ 情侶</span>
              </div>
            </div>
          </div>
        )}
      </section>
      {showReport && <Report formData={formData} />}
    </div >
  );
};

export default CampaignExamplePage;