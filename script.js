const copyButton = document.querySelector("#copy-kakao");
const kakaoId = document.querySelector("#kakao-id");
const status = document.querySelector("#copy-status");

copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  const id = kakaoId.textContent.trim();
  status.textContent = "";

  try {
    await navigator.clipboard.writeText(id);
    status.textContent = "카카오톡 ID를 복사했습니다.";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(kakaoId);
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = "자동 복사를 사용할 수 없습니다. 표시된 ID를 직접 복사해 주세요.";
  }
});

