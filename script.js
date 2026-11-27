// UI 구성 단계: 실제 계산 및 처리 로직은 추후 단계에서 구현합니다.
document.addEventListener("DOMContentLoaded", () => {
  // 1. 글자 수 계산기 요소
  const charTextInput = document.getElementById("charTextInput");
  const charExcludeSpace = document.getElementById("charExcludeSpace");
  const charCalcBtn = document.getElementById("charCalcBtn");
  const charResetBtn = document.getElementById("charResetBtn");
  const charResultOutput = document.getElementById("charResultOutput");

  // 2. D-day 계산기 요소
  const ddayTitleInput = document.getElementById("ddayTitleInput");
  const ddayDateInput = document.getElementById("ddayDateInput");
  const ddayIncludeToday = document.getElementById("ddayIncludeToday");
  const ddayCalcBtn = document.getElementById("ddayCalcBtn");
  const ddayResetBtn = document.getElementById("ddayResetBtn");
  const ddayResultOutput = document.getElementById("ddayResultOutput");

  // 3. 랜덤 순서 정하기 요소
  const orderNamesInput = document.getElementById("orderNamesInput");
  const orderShowNumber = document.getElementById("orderShowNumber");
  const orderPickBtn = document.getElementById("orderPickBtn");
  const orderResetBtn = document.getElementById("orderResetBtn");
  const orderResultOutput = document.getElementById("orderResultOutput");

  // 4. 팀 구성하기 요소
  const teamMembersInput = document.getElementById("teamMembersInput");
  const teamModeSelect = document.getElementById("teamModeSelect");
  const teamNumberInput = document.getElementById("teamNumberInput");
  const teamMakeBtn = document.getElementById("teamMakeBtn");
  const teamResetBtn = document.getElementById("teamResetBtn");
  const teamResultOutput = document.getElementById("teamResultOutput");

  // 5. 발표 시간 계산기 요소
  const speechScriptInput = document.getElementById("speechScriptInput");
  const speechSpeedSelect = document.getElementById("speechSpeedSelect");
  const speechExtraInput = document.getElementById("speechExtraInput");
  const speechCalcBtn = document.getElementById("speechCalcBtn");
  const speechResetBtn = document.getElementById("speechResetBtn");
  const speechResultOutput = document.getElementById("speechResultOutput");

  // 6. 스톱워치 요소
  const stopwatchScreen = document.getElementById("stopwatchScreen");
  const swStartBtn = document.getElementById("swStartBtn");
  const swLapBtn = document.getElementById("swLapBtn");
  const swResetBtn = document.getElementById("swResetBtn");
  const swResultOutput = document.getElementById("swResultOutput");

  // 7. BMI 계산기 요소
  const bmiHeightInput = document.getElementById("bmiHeightInput");
  const bmiWeightInput = document.getElementById("bmiWeightInput");
  const bmiCalcBtn = document.getElementById("bmiCalcBtn");
  const bmiResetBtn = document.getElementById("bmiResetBtn");
  const bmiResultOutput = document.getElementById("bmiResultOutput");

  // 8. 준비물 체크리스트 요소
  const checklistItemInput = document.getElementById("checklistItemInput");
  const checklistTagSelect = document.getElementById("checklistTagSelect");
  const checklistAddBtn = document.getElementById("checklistAddBtn");
  const checklistClearCheckedBtn = document.getElementById("checklistClearCheckedBtn");
  const checklistResetBtn = document.getElementById("checklistResetBtn");
  const checklistItemsList = document.getElementById("checklistItemsList");
  const checklistResultOutput = document.getElementById("checklistResultOutput");

  void {
    charTextInput,
    charExcludeSpace,
    charCalcBtn,
    charResetBtn,
    charResultOutput,
    ddayTitleInput,
    ddayDateInput,
    ddayIncludeToday,
    ddayCalcBtn,
    ddayResetBtn,
    ddayResultOutput,
    orderNamesInput,
    orderShowNumber,
    orderPickBtn,
    orderResetBtn,
    orderResultOutput,
    teamMembersInput,
    teamModeSelect,
    teamNumberInput,
    teamMakeBtn,
    teamResetBtn,
    teamResultOutput,
    speechScriptInput,
    speechSpeedSelect,
    speechExtraInput,
    speechCalcBtn,
    speechResetBtn,
    speechResultOutput,
    stopwatchScreen,
    swStartBtn,
    swLapBtn,
    swResetBtn,
    swResultOutput,
    bmiHeightInput,
    bmiWeightInput,
    bmiCalcBtn,
    bmiResetBtn,
    bmiResultOutput,
    checklistItemInput,
    checklistTagSelect,
    checklistAddBtn,
    checklistClearCheckedBtn,
    checklistResetBtn,
    checklistItemsList,
    checklistResultOutput,
  };
});
