/**
 * 褒め言葉の滝を生成し、サイトの表示設定を管理するスクリプト
 */

// 褒め言葉オブジェクトの定義
var compliment = new Object();

// 褒め言葉のリスト
compliment.list = [
    "素晴らしい！",
    "最高だね",
    "がんばった",
    "優しいね",
    "頼りになる"
];

// 褒め言葉の単語を生成して画面に表示する関数
compliment.set = function() {
    // 新しいspan要素を生成
    var span = document.createElement("span");
    // CSSクラスを追加
    span.className = "compliment";
    // ランダムな位置に配置
    span.style.left = ( Math.random() * 100 ) + "%";
    span.style.top = ( Math.random() * 100 ) + "%";
    // リストからランダムに単語を選択してテキストに設定
    span.textContent = compliment.list[ Math.floor( Math.random()*compliment.list.length) ];

    // アニメーション終了後に要素を削除
    span.addEventListener('transitionend', function(e) {
        if (e.propertyName === 'opacity') {
            this.remove();
        }
    });

    // body要素に要素を追加
    document.body.appendChild( span );

    // 短い遅延後にアニメーション用のクラスを追加
    setTimeout(function(){
      span.classList.add('show');
    }, 10);
};

// ページの読み込み完了後に実行される処理
window.addEventListener('DOMContentLoaded', (event) => {
    // 褒め言葉生成のタイマーを設定 (500ミリ秒ごとに実行)
    compliment.tmr = setInterval( compliment.set, 500 );

    // フォント変更ボタンの要素を取得
    const defaultButton = document.getElementById('font-default');
    const gothicButton = document.getElementById('font-gothic');
    const minchoButton = document.getElementById('font-mincho');
    const meiryoButton = document.getElementById('font-meiryo');

    // body要素を取得
    const bodyElement = document.body;

    // localStorageから保存されたフォント設定を読み込み
    const savedFont = localStorage.getItem('selectedFont');
    if (savedFont) {
        bodyElement.style.fontFamily = savedFont;
    }
    
    // 各フォントボタンにクリックイベントを設定
    if (defaultButton) {
        defaultButton.addEventListener('click', function() {
            bodyElement.style.fontFamily = '';
            localStorage.removeItem('selectedFont');
        });
    }
    if (gothicButton) {
        gothicButton.addEventListener('click', function() {
            const font = '"游ゴシック", "Yu Gothic", "メイリオ", "Meiryo", sans-serif';
            bodyElement.style.fontFamily = font;
            localStorage.setItem('selectedFont', font);
        });
    }
    if (minchoButton) {
        minchoButton.addEventListener('click', function() {
            const font = '"游明朝", "Yu Mincho", "ヒラギノ明朝 ProN W3", "Hiragino Mincho ProN", serif';
            bodyElement.style.fontFamily = font;
            localStorage.setItem('selectedFont', font);
        });
    }
    if (meiryoButton) {
        meiryoButton.addEventListener('click', function() {
            const font = '"メイリオ", "Meiryo", sans-serif';
            bodyElement.style.fontFamily = font;
            localStorage.setItem('selectedFont', font);
        });
    }
    
    // カラーセットの定義
    const colorSets = {
        'color-default': {
            bgColor:'#fff',
            fontColor: '#000'
        },
        'color-set-1': {
            bgColor: '#e6f4ff',
            fontColor: '#5c98d4'
        },
        'color-set-2': {
            bgColor: '#fff8dc',
            fontColor: '#8b4513'
        },
        'color-set-3': {
            bgColor: '#fce4ec', 
            fontColor: '#e91e63'
        }
    };
    
    // カラー変更ボタンとアイコンの要素を取得
    const colorButtons = document.querySelectorAll('.menu-dropup-item p.color-preview');
    const mainColorIcon = document.getElementById('main-color-icon');
    
    // 選択されたカラーセットを適用する関数
    const applyColorSet = (setId) => {
        const colors = colorSets[setId];
        if (colors) {
            // bodyの背景色と文字色を変更
            document.body.style.backgroundColor = colors.bgColor;
            document.body.style.color = colors.fontColor;
            
            // メニューアイコンの色を変更
            const mainLeftHalf = mainColorIcon.querySelector('.left-half-bg');
            const mainRightHalf = mainColorIcon.querySelector('.right-half-font');
            mainLeftHalf.style.backgroundColor = colors.bgColor;
            mainRightHalf.style.backgroundColor = colors.fontColor;
            
            // localStorageに設定を保存
            localStorage.setItem('selectedColorSet', setId);
        }
    };
    
    // ページ読み込み時に保存されたカラーセットを適用
    const savedColorSet = localStorage.getItem('selectedColorSet');
    if (savedColorSet) {
        applyColorSet(savedColorSet);
    } else {
        // 保存されていなければデフォルトを適用
        applyColorSet('color-default');
    }
    
    // 各カラーボタンにクリックイベントを設定
    colorButtons.forEach(button => {
        button.addEventListener('click', () => {
            const setId = button.id;
            applyColorSet(setId);
        });
    });
});