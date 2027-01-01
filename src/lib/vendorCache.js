/**
 * 外部ライブラリ（public/vendor/）の控え。
 *
 * 名前は、Service Worker の側（vite.config.js）と画面の側で同じでなければならない。
 * ここ 1 か所で決めて、両方から読む。ライブラリの版を上げて中身が変わったら、
 * この名前の数字も上げること（上げないと、古い中身を出しつづける）。
 */
export const VENDOR_CACHE = 'digital-textbook-vendor-v1';

/**
 * いま読み終わったライブラリを、Service Worker と同じ控えに入れる。
 *
 * 初めて開いた回は、Service Worker が動きだす前にライブラリを読み終わっている。
 * Service Worker を通っていないので、ほうっておくと控えに入らない。そのため以前は、
 * 1 回開いただけの端末をネットなしで開くと「ライブラリの読み込みに失敗しました」で止まった
 * （使い方には「一度開いておけば、次からはつながっていなくても起動します」とある）。
 *
 * 読んだばかりのものなので、ふつうはブラウザの手元の写しから入る。
 * 先読みの一覧に足すのとちがって、校内 Wi-Fi の通信は増えない。
 */
export const keepVendorForOffline = async (urls) => {
  if (!('caches' in window)) return; // https で開いていないときは使えない
  try {
    const cache = await caches.open(VENDOR_CACHE);
    for (const url of urls) {
      if (!(await cache.match(url))) await cache.add(url);
    }
  } catch (error) {
    // 入らなくても、いまの画面は動く。次に開いたときに、もう一度ためす
    console.warn('ライブラリの控えを作れませんでした:', error);
  }
};
