document.getElementById("ClickMe").addEventListener("click", () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.tabs.sendMessage(tabs[0].id, { action: "scrapeProducts" }, (products) =>{
            if (products && products.length > 0){
                DownloadCsv(products);
            }
            else{
                alert("Export Fail");
            }
        });
    });
});

function DownloadCsv(products)
{
    let csv = "Index,Title,Current Price,Old Price\n";
    products.forEach(p => {
        csv += `"${p.index2}","${p.title}","${p.currentPrice}","${p.oldPrice}"\n`;
    });

    // Create a Blob
    let blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    let url = URL.createObjectURL(blob);

    // Trigger forced download
    let a = document.createElement("a");
    a.href = url;
    a.download = "products.csv";   // filename
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // Release the object URL
    URL.revokeObjectURL(url);
}
