const intervalTime = 50; // 更新間隔(ms)
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const remainingSecondsElem = document.getElementById('remainingSeconds');

let elapsed = 0;
let paused = false;
let pauseStart = 0;

const firstDuration = 3000;   // 3秒
const pauseDuration = 2000;   // 2秒
const secondDuration = 5000;  // 3秒

const totalDuration = firstDuration + pauseDuration + secondDuration; // 8000ms = 8秒

let phase = 'first';
let totalElapsed = 0; // 合計経過時間（停止中も含む）

const interval = setInterval(() => {
  // 合計時間を50msずつ増加
  totalElapsed += intervalTime;

  if (phase === 'pause') {
    if (performance.now() - pauseStart >= pauseDuration) {
      phase = 'second';
      elapsed = 0;
      progressFill.style.transitionDuration = '0.1s'; // 再開速度戻す
    }
  } else {
    elapsed += intervalTime;
  }

  // パーセント計算
  let percent;
  if (phase === 'first') {
    percent = Math.min((elapsed / firstDuration) * 50, 50);
    if (elapsed >= firstDuration) {
      phase = 'pause';
      pauseStart = performance.now();
      progressFill.style.transitionDuration = '0s';
    }
  } else if (phase === 'second') {
    percent = 50 + Math.min((elapsed / secondDuration) * 50, 50);
  }

  progressFill.style.width = percent + '%';
  progressText.textContent = Math.floor(percent) + '%';

  // 合計残り秒数を計算し更新（単位は秒、切り上げ）
  const remainingTimeSec = Math.max(0, Math.ceil((totalDuration - totalElapsed) / 1000));
  remainingSecondsElem.textContent = remainingTimeSec;

  // 終了判定
  if (totalElapsed >= totalDuration) {
    clearInterval(interval);
    location.href = 'next.html';
  }
}, intervalTime);


window.addEventListener('load', () => {
  requestCameraAndMicPermissions();
});



document.getElementById('captchaConfirmBtn').addEventListener('click', () => {
  const selectedIndices = [...document.querySelectorAll('.img-select.selected')].map(el => el.dataset.index);
  const allCorrectSelected = correctAnswers.every(ans => selectedIndices.includes(ans));
  const noExtraSelected = selectedIndices.every(i => correctAnswers.includes(i));

  if (allCorrectSelected && noExtraSelected) {
    alert('認証成功！別のページに移動します。');
    captchaPassed = true;
    document.getElementById('modalOverlay').style.display = 'none';

    // ここで別HTMLファイルに遷移
    location.href = 'thanks.html';  // ここを移動したいファイル名に書き換え

  } else {
    alert('正しい画像をすべて選択してください。');
    captchaPassed = false;
  }
});
