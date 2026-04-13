export default function downloadExcelFile(resp, fileName) {
  const href = `data:text/csv; base64, ${resp}`;
  const link = document.createElement('a');
  link.href = href;
  link.setAttribute('download', fileName);
  link.setAttribute('class', 'download__link');
  document.body.appendChild(link);
}
