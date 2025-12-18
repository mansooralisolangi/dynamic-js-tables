
function create_tabel(event) {
    event.preventDefault();

    const start = parseInt(document.getElementById('Start').value);
    const end = parseInt(document.getElementById('End').value);
    const table__number = parseInt(document.getElementById("tableNumbers").value);
// alert(start)
    const table_result = document.getElementById('table_result');
    const outputSection = document.getElementById('buttons_div');

    if (start <= 0 || end <= 0 || isNaN(table__number) || table__number<=0) {
        // alert("Enter valid numbers greater than 0");
if (start <= 0 || end <= 0 || isNaN(table__number) || table__number <= 0) {
    Swal.fire({
        icon: 'error',
        title: 'Invalid Input',
        text: 'Please enter positive numbers greater than 0.',
        footer: 'Table create '
    });
    return;
}

     return;
    }

 // for(let i = 1; i <= 10; i++){
     // console.log("sdf " + i);
     //  }


    table_result.innerHTML = '';
    let tableHtml = `
        <div class="table-card">
            <div class="table-header">Table of ${table__number}</div>
            <div class="table-sub-header">
                <div>Calculation</div>
                <div>Result</div>
            </div>
            <div class="table-body">`;

    for (let i = start; i <= end; i++) {
        tableHtml += `
            <div class="table-row">
                <span>${table__number} × ${i} = </span>
                <span>${table__number * i}</span>
            </div>`;
    }

    tableHtml += `</div></div>`;

    table_result.innerHTML = tableHtml;
    
    outputSection.style.display = 'block';
    window.scrollTo({ top: outputSection.offsetTop - 20, behavior: 'smooth' });

    //    point tb noted here  is this defination:  ..  window.scrollTo()  is a built-in JavaScript function that scrolls the window to a specific position.
}



function getRawText() {
    const start = parseInt(document.getElementById('Start').value);
    const end = parseInt(document.getElementById('End').value);
    const tableInput = document.getElementById("tableNumbers").value;
    const tableList = tableInput.split(',').map(number => parseInt(number.trim())).filter(number => !isNaN(number));
        
        // description is nhere                   // Ye line user ke input se comma-separated numbers leta hai, unko number mein convert karta hai, aur jo galat values hoti hain unko hata deta hai.
                        // const tableList = tableInput
                        //   .split(',')                  // user input ko comma (,) se alag karta hai
                        //   .map(number => parseInt(number.trim())) // har value ko clean karke number banata hai
                        //   .filter(number => !isNaN(number));       // sirf valid numbers rakhta hai
                    


let text = " TABLE DATA \n====================\n\n";
    
    tableList.forEach(number => {
        text += `[ TABLE OF ${number} ]\n`;
        for (let i = start; i <= end; i++) {
            text += `${number} x ${i} = ${number * i}\n`;
        }
        text += `\n`;
    });
    
    return text;
}


function copyToClipboard() {
    const text = getRawText();

    navigator.clipboard.writeText(text).then(() => {

        Swal.fire({
            icon: 'success',
            title: 'Copied!',
            text: 'Data copied to clipboard successfully.',
            timer: 2000,
            showConfirmButton: false
        });

    }).catch(err => {

        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Failed to copy data to clipboard.'
        });

        console.error('Error copying text: ', err);
    });
}


function downloadPDF() {
    Swal.fire({
        title: 'Export Professional Report?',
        text: "Your tables will be generated with a premium design and footer.",
        icon: 'info',
        showCancelButton: true,
        confirmButtonColor: '#10b981', 
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Yes, Export'
    }).then((result) => {
        if (!result.isConfirmed) return;

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        const pageWidth = 210;
        const pageHeight = 297;

        const colors = {
            primary: [15, 23, 42],    
            accent: [16, 185, 129],   
            textMain: [31, 41, 55],   
            textLight: [255, 255, 255],
            rowEven: [248, 250, 252], 
            rowBorder: [226, 232, 240]
        };

        function drawPageLayout(pageNum, totalPages) {
            doc.setFillColor(...colors.primary);
            doc.rect(0, 0, pageWidth, 35, 'F');
            
            
            doc.setFillColor(...colors.accent);
            doc.rect(0, 35, pageWidth, 2, 'F');

            doc.setTextColor(...colors.textLight);
            doc.setFont("helvetica", "bold");
            doc.setFontSize(20);
            doc.text("TABLE DATA", 20, 22);
            
            doc.setFont("helvetica", "normal");
            doc.setFontSize(9);
            doc.text("", 20, 28);

            doc.setFillColor(...colors.primary);
            doc.rect(0, pageHeight - 15, pageWidth, 15, 'F');
            
            doc.setTextColor(...colors.textLight);
            doc.setFontSize(9);
            doc.text("", 20, pageHeight - 6);
            doc.text(`Page ${pageNum}`, pageWidth - 30, pageHeight - 6);
        }

        const start = parseInt(document.getElementById('Start').value) || 1;
        const end = parseInt(document.getElementById('End').value) || 10;
        const tableInput = document.getElementById("tableNumbers").value;
        const tableList = tableInput.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));

        let startY = 55;
        let currentPage = 1;
        drawPageLayout(currentPage);

        tableList.forEach((number) => {
          
            if (startY > pageHeight - 60) {
                doc.addPage();
                currentPage++;
                drawPageLayout(currentPage);
                startY = 55;
            }

            doc.setFont("helvetica", "bold");
            doc.setFontSize(12);
            doc.setTextColor(...colors.primary);
            doc.text(`Table  Of: ${number}`, 20, startY);
            
            startY += 6;
            
            // Table Header Row
            doc.setFillColor(...colors.accent);
            doc.rect(20, startY, 170, 10, 'F');
            
            doc.setTextColor(...colors.textLight);
            doc.setFontSize(10);
            doc.text("", 50, startY + 6.5, { align: "center" });
            doc.text("", 105, startY + 6.5, { align: "center" });
            doc.text("", 160, startY + 6.5, { align: "center" });

            startY += 10;

            // Table Rows
            doc.setFont("courier", "bold");
            doc.setTextColor(...colors.textMain);

            for (let i = start; i <= end; i++) {
                // Page break logic
                if (startY > pageHeight - 25) {
                    doc.addPage();
                    currentPage++;
                    drawPageLayout(currentPage);
                    startY = 55;
                }
                if (i % 2 === 0) {
                    doc.setFillColor(...colors.rowEven);
                    doc.rect(20, startY, 170, 8, 'F');
                }
                doc.setDrawColor(...colors.rowBorder);
                doc.rect(20, startY, 170, 8); 

              
                doc.text(`${number} x ${i}`, 50, startY + 5.5, { align: "center" });
                doc.text("=", 105, startY + 5.5, { align: "center" });
                doc.text((number * i).toString(), 160, startY + 5.5, { align: "center" });

                startY += 8;
            }

            startY += 15; 
        });

        doc.save("Professional_Table_Report.pdf");
        Swal.fire('Success!', 'Your designed report has been downloaded.', 'success');
    });
}


function downloadWord() {

    Swal.fire({
        title: 'Export Word Report?',
        text: 'Do you want to download the professional Word (.doc) report?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Yes, Download',
        cancelButtonText: 'Cancel'
    }).then((result) => {

        if (!result.isConfirmed) return;

        const start = parseInt(document.getElementById('Start').value) || 1;
        const end = parseInt(document.getElementById('End').value) || 10;
        const tableInput = document.getElementById("tableNumbers").value;

        const tableList = tableInput
            .split(',')
            .map(n => parseInt(n.trim()))
            .filter(n => !isNaN(n));

        let html = `
        <html>
        <head>
            <meta charset="UTF-8">
            <style>
                body { font-family: Arial, Helvetica, sans-serif; color: #1f2937; }
                .header {
                    background: #0f172a;
                    color: #ffffff;
                    padding: 20px;
                    font-size: 24px;
                    font-weight: bold;
                    border-bottom: 5px solid #10b981;
                }
                .footer {
                    background: #0f172a;
                    color: #ffffff;
                    padding: 10px;
                    text-align: center;
                    font-size: 11px;
                    margin-top: 30px;
                }
                .table-title {
                    margin-top: 30px;
                    font-size: 18px;
                    font-weight: bold;
                    color: #0f172a;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 10px;
                }
                th {
                    background: #10b981;
                    color: #ffffff;
                    padding: 10px;
                    border: 1px solid #e5e7eb;
                    text-align: center;
                }
                td {
                    padding: 8px;
                    border: 1px solid #e5e7eb;
                    text-align: center;
                    font-family: "Courier New", monospace;
                }
                tr:nth-child(even) td { background: #f8fafc; }
            </style>
        </head>
        <body>

            <div class="header">TABLE DATA</div>
        `;

        tableList.forEach(number => {
            html += `
                <div class="table-title">Table Of: ${number}</div>
                <table>
                    <tr>
                        <th></th>
                        <th></th>
                        <th></th>
                    </tr>
            `;

            for (let i = start; i <= end; i++) {
                html += `
                    <tr>
                        <td>${number}</td>
                        <td>${i}</td>
                        <td>${number * i}</td>
                    </tr>
                `;
            }

            html += `</table>`;
        });

        html += `
            <div class="footer"></div>
        </body>
        </html>
        `;

        const blob = new Blob([html], { type: 'application/msword' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = 'Professional_Table_Report.doc';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        Swal.fire('Downloaded!', 'Word report saved successfully.', 'success');
    });
}









                        