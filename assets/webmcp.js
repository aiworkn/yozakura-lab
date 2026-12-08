/* ===== window.YOZAKURA API + WebMCP =====
   Yozakura Lab のサイト情報を AI エージェント向けに公開する読み取り専用 API。
   対応ブラウザでは WebMCP ツールとして登録され、それ以外の環境では
   window.YOZAKURA から同じ関数を直接呼べる。 */
(function () {
  'use strict';

  var DATA = {
    about: {
      name: 'Yozakura Lab（ヨザクララボ）',
      philosophy: '3Dでものを見る — Seeing the world in 3D',
      business: 'XR・空間体験の開発／iOS アプリ開発／AI コンテンツ制作／ロボティクス研究開発',
      base: '東京都',
      operation: '個人ラボ（運営者1名）。相談への対応から設計・開発まで運営者本人が担当',
      url: 'https://yozakuralab.com/'
    },
    fields: [
      {
        name: 'XR・空間体験',
        summary: 'スマートグラスやヘッドセット、空間ディスプレイのための空間ビデオ再生と、3D・XR を用いた展示・空間体験の開発。',
        tech: 'Unity / Swift・Metal / AVFoundation',
        methods: '3D Gaussian Splatting / スマートフォン3Dスキャン / 空間ディスプレイ・ライトフィールド表示',
        price_note: '展示アプリ制作 ¥300,000〜（規模・内容によりお見積もり）'
      },
      {
        name: 'アプリ開発',
        summary: 'iPhone 向けネイティブアプリの企画・開発・公開。処理を端末内で完結させる、プライバシーと速さを両立する設計が特徴。',
        tech: 'Swift / iOS ネイティブ開発'
      },
      {
        name: 'AIコンテンツ制作',
        summary: 'AI と人の手仕事を組み合わせたコンテンツの量産体制づくり。LINEスタンプブランド「ぽてっと小箱」の企画・制作・申請・プロモーションを AI と運用。',
        tech: 'AI ワークフロー設計 / コンテンツ量産体制'
      },
      {
        name: 'ロボティクス',
        summary: '二足歩行ロボットの設計と、学習ロボットアームによる模倣学習の実験。',
        tech: 'CAD設計（CadQuery）/ LeRobot / 模倣学習'
      }
    ],
    works: [
      {
        name: 'Spatial Player for XREAL',
        category: 'XR — iOS APP',
        status: '販売中',
        summary: 'XREAL の AR グラスで空間ビデオを楽しむための iPhone アプリ。App Store にて ¥500 で販売中。',
        url: 'https://apps.apple.com/jp/app/spatial-player-for-xreal/id6831853946'
      },
      {
        name: 'ローカル翻訳ちゃん',
        category: 'APP — VOICE & AI',
        status: '開発中',
        summary: '録音・文字起こし・翻訳のすべてを iPhone の中だけで完結させる、オンデバイス音声翻訳メモアプリ。'
      },
      {
        name: 'ぽてっと小箱',
        category: 'AI CONTENT — LINE STAMPS',
        status: '販売中',
        summary: '色鉛筆タッチの LINE スタンプブランド。LINEスタンプ 204セットを販売中（2026年11月確認）。',
        url: 'https://store.line.me/stickershop/author/6742262/ja'
      },
      {
        name: 'MD-01',
        category: 'ROBOTICS — R&D',
        status: '設計フェーズ',
        summary: '全高約25cm、15自由度のオリジナル小型二足歩行ロボット。設計書・パラメトリック CAD モデルまで完了。'
      }
    ],
    service: {
      spatial_video_shooting: {
        name: '空間動画の出張撮影',
        summary: '誕生日会・結婚式・家族行事などへ出張し、iPhone の空間動画で 60〜90分ほど撮影。その場で XREAL のグラスで立体再生して確認できる。稼働は土日が基本。',
        deliverable: '撮影した空間動画のデータのみ（特殊な編集なし）。見返すには XREAL のグラスと再生アプリ「Spatial Player for XREAL」（¥500）が別途必要。',
        price: '基本プラン ¥39,800（税込）／ モニター価格 ¥19,800（先着3組・SNSへの掲載可と感想の提供が条件）',
        area: '都内は出張費込み。遠方は交通費実費＋出張料。',
        how_to_order: 'hello@yozakuralab.com まで希望の日程と場所を連絡'
      },
      exhibition_app_development: {
        name: '展示アプリ制作',
        summary: '展示・空間体験向けアプリの企画・開発。XR・空間ディスプレイ・3D 表示など。',
        price: '¥300,000〜（規模・内容によりお見積もり）',
        how_to_order: 'hello@yozakuralab.com まで用途・対象端末・希望時期を連絡'
      },
      japan_scenery_filming: {
        name: '日本の景色撮影',
        summary: '日本の景色・風景の撮影。主に東京で対応。',
        price: '¥100,000〜（主に東京）／関西など遠方への出張は ¥300,000〜（飛行機代など移動費の目安込み）',
        delivery: 'ご依頼から約3週間',
        how_to_order: 'hello@yozakuralab.com まで場所と希望時期を連絡'
      },
      message_video_production: {
        name: 'メッセージ付き動画制作',
        summary: '大切な人へのメッセージを込めた動画の制作。主に東京で対応。',
        price: '¥100,000〜（主に東京）／関西など遠方への出張は ¥300,000〜（飛行機代など移動費の目安込み）',
        delivery: 'ご依頼から約3週間',
        how_to_order: 'hello@yozakuralab.com まで内容と希望時期を連絡'
      }
    },
    contact: {
      email: 'hello@yozakuralab.com',
      x: 'https://x.com/yozakura_lab',
      web: 'https://yozakuralab.com/',
      note: '仕事の相談は、用途・対象端末・希望時期を分かる範囲で知らせてください。'
    }
  };

  var YO_API = {
    about: function () { return DATA.about; },
    fields: function () { return { fields: DATA.fields }; },
    works: function () { return { works: DATA.works }; },
    service: function () { return DATA.service; },
    contact: function () { return DATA.contact; }
  };
  window.YOZAKURA = YO_API;

  function registerYozakuraWebMCP() {
    var statusEl = document.getElementById('webmcp-status');
    var mc = (typeof document !== 'undefined' && document.modelContext) ||
             (typeof navigator !== 'undefined' && navigator.modelContext);
    if (!mc || typeof mc.registerTool !== 'function') {
      if (statusEl) statusEl.textContent = 'WebMCP: このブラウザは未対応（window.YOZAKURA API は利用可能）';
      return;
    }
    var text = function (obj) { return { content: [{ type: 'text', text: JSON.stringify(obj) }] }; };
    var tools = [
      {
        name: 'yozakura_about',
        description: 'Yozakura Lab の概要を返す。屋号、理念「3Dでものを見る」、事業内容、拠点、運営体制を含む。ラボ全体像を把握したいときに使う。',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: async function () { return text(YO_API.about()); }
      },
      {
        name: 'yozakura_fields',
        description: 'Yozakura Lab の活動領域（XR・空間体験／アプリ開発／AIコンテンツ制作／ロボティクス）と使用技術を返す。展示アプリ制作の価格目安も含む。',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: async function () { return text(YO_API.fields()); }
      },
      {
        name: 'yozakura_works',
        description: 'Yozakura Lab の制作実績の一覧を返す。Spatial Player for XREAL、ローカル翻訳ちゃん、ぽてっと小箱、MD-01 の状態と概要を含む。',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: async function () { return text(YO_API.works()); }
      },
      {
        name: 'yozakura_service',
        description: 'Yozakura Lab の提供サービスの料金と申し込み方法を返す。空間動画の出張撮影（基本 ¥39,800／モニター ¥19,800）、展示アプリ制作（¥300,000〜）、日本の景色撮影（¥100,000〜、遠方は ¥300,000〜）、メッセージ付き動画制作（¥100,000〜、遠方は ¥300,000〜）を含む。',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: async function () { return text(YO_API.service()); }
      },
      {
        name: 'yozakura_contact',
        description: 'Yozakura Lab の連絡先を返す。メール hello@yozakuralab.com、X、Web サイト。仕事の相談時に伝えるべき項目も含む。',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: async function () { return text(YO_API.contact()); }
      }
    ];
    var ok = 0;
    for (var i = 0; i < tools.length; i++) {
      try {
        var r = mc.registerTool(tools[i]);
        if (r && r.catch) r.catch(function () {});
        ok++;
      } catch (e) { /* duplicate or unsupported: ignore */ }
    }
    if (statusEl) statusEl.textContent = 'WebMCP: 有効（ツール ' + ok + ' 件登録済み）';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', registerYozakuraWebMCP);
  } else {
    registerYozakuraWebMCP();
  }
})();
