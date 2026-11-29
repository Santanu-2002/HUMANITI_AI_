export function downloadReport(report) {
    const reportJson = JSON.stringify(report, null, 2);
    const reportBlob = new Blob([reportJson], { type: 'application/json' });
    const reportUrl = URL.createObjectURL(reportBlob);
    const downloadLink = document.createElement('a');

    downloadLink.href = reportUrl;
    downloadLink.download = 'humaniti-assessment.json';
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();

    setTimeout(() => URL.revokeObjectURL(reportUrl), 1000);
}
