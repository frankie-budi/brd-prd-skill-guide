/**
 * Panduan Skill BRD & PRD — web app Google Apps Script.
 * Buat file HTML bernama persis "Index" dan isi dengan index.html.
 * Deploy → New deployment → Web app, Execute as: Me, Who has access: Anyone.
 * Catatan: tombol unduh di halaman mengarah ke repo GitHub.
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Panduan Skill BRD & PRD')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
