
function doPost(e) {

  const answer = (e.parameter.answer || "").trim();

  if (!answer || answer.length > 500) {
    return ContentService.createTextOutput("Invalid");
  }

  const sheet = SpreadsheetApp
    .getActiveSpreadsheet()
    .getActiveSheet();

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["زمان", "پاسخ"]);
  }

  sheet.appendRow([
    new Date(),
    answer
  ]);

  return ContentService.createTextOutput("Success");
}

function doGet() {
  return ContentService.createTextOutput(
    "Describe Me is running!"
  );
}
