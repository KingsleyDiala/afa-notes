
// Components
import React, {useState} from "react";
import { GoDownload } from "react-icons/go";
import { Divider, Box} from "@mantine/core";


// Hooks
import { useRedux } from "@/helpers/hooks";

// Helper
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { toast } from "sonner";

import { CgTrashEmpty } from "react-icons/cg";

const InvoiceTable: React.FC = () => {

  // initialize state management
  const { selector } = useRedux();

  // grab all the payment history
  const user: any = selector((state) => state.App.Auth.loggedInUser);
  const paymentInfo: any = user?.payment?.history;

  // define the path to AFAnotes logo
  const afanotesLogoPath = "/images/afanotes-vertical.png";

  // pagination for invoice
  const ITEMS_PER_PAGE = 13; // Set the number of items per page
  const [currentPage, setCurrentPage] = useState(1);

  // Function to get the current items to display
  const getCurrentItems = () => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    return paymentInfo.slice(start, end);
  };

  // Function to handle page change
  const handlePageChange = (newPage: any) => {
    setCurrentPage(newPage);
  };

  // Calculate the total number of pages
  const totalPages = Math.ceil(paymentInfo.length / ITEMS_PER_PAGE);


  const formatDate = (date: any, showfull: boolean) => {
    const day = date.getDate();
    const monthNames = ["January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();

    const suffixes = ["th", "st", "nd", "rd"];
    const relevantSuffix = (day % 10 <= 3 && Math.floor(day / 10) !== 1) ? suffixes[day % 10] : suffixes[0];

    if(showfull === true){
      return `${day}${relevantSuffix} ${month} ${year}`;
    }else{
      return `${month} ${year}`;
    }
  };
  
  const downloadInvoice = async (invoiceDetail: any) => {
    toast.loading("Downloading invoice...");
    
    // Define the CSS styles as a string
    const invoiceCss = `
        body {
            font-family: 'Helvetica Neue', 'Helvetica', Arial, sans-serif;
            background-color: #E7E7E7;
            font-size: 18px;
            line-height: 1.4;
            color: #555;
        }
        
        .invoice-box {
            max-width: 800px;
            margin: auto;
            padding: 30px;
            border: 1px solid #EEE;
            box-shadow: 0 0 10px rgba(0, 0, 0, .15);
            font-size: 16px;
            line-height: 24px;
            background-color: #FFF;
        }
        
        .header h2 {
            font-size: 24px;
            color: #333;
            margin-bottom: 60px;
        }
        
        .details-container {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 60px;
        }
                
        .your-details, .client-details {
            /* Adjust the width as necessary */
            width: 30%;
        }
        
        .client-details {
            text-align: right; /* Aligns the text to the right */
        }
        
        .details-container div {
            width: 45%;
        }
        
        .details-container h3 {
            margin-bottom: 5px;
            font-size: 18px;
            color: #333;
        }
        
        .invoice-info {
            display: flex;
            justify-content: space-between;
            margin-bottom: 40px;
        }
        
        .items-table, .summary-table {
            width: 100%;
            border-collapse: collapse;
        }
        
        .items-table th, .items-table td, .summary-table td {
            padding: 8px;
            border: 1px solid #EEE;
        }
        
        .items-table th:nth-child(1), .items-table td:nth-child(1) {
            width: 40%; /* Adjust as needed */
            text-align: left;
        }
        
        .items-table th:nth-child(2), .items-table td:nth-child(2) {
            width: 20%; /* Adjust as needed */
            text-align: center;
        }
        
        .items-table th:nth-child(3), .items-table td:nth-child(3),
        .summary-table td:nth-child(1) {
            width: 20%; /* Adjust as needed */
            text-align: center;
        }
        
        .items-table th:nth-child(4), .items-table td:nth-child(4),
        .summary-table td:nth-child(2) {
            width: 20%; /* Adjust as needed */
            text-align: right;
        }
        
        .summary-table td:nth-child(1) {
            font-weight: bold;
            text-align: right;
        }
        
        .summary-table {
            margin-top: 50px;
            border-top: none;
        }
        
        /* Remove the border from the first cell of the summary table to align it under the "Rate" column */
        .summary-table tr:first-child td:first-child, 
        .summary-table tr:nth-child(2) td:first-child {
            border-left: none;
        }
        
        /* Add bold styling to the total row */
        .summary-table tr:last-child td:first-child {
            font-weight: bold;
        }
        
        .footer p {
            text-align: center;
            color: #777;
            margin-top: 20px;
        }
        
        .footer p {
            font-size: 13px; /* Sets the font size of the text within the footer */
            line-height: 1.6; /* Adjusts the line height for better readability */
            margin-top: 0; /* Resets any top margin for the paragraph if not needed */
            margin-bottom: 0; /* Resets any bottom margin for the paragraph if not needed */
        }
    `;

    // Generate the invoice HTML content
    const invoiceHtml = `
    <html lang="en" xmlns="http://www.w3.org/1999/html">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <!-- Include Title -->
          <title>Invoice</title>
          <!-- Include Styles -->
          <style>
            ${invoiceCss}
          </style>
      </head>
      <body>
          <div class="invoice-box">
              <div class="header">
                  <img src="${afanotesLogoPath}" alt="AFAnotes Logo" style="width: 400px; height: auto;"/><br><br><br>
                  <h2>Final invoice for the ${formatDate(new Date(invoiceDetail?.currentBillingMonth), false)} billing period</h2>
              </div>
              <div class="details-container">
                  <div class="your-details">
                      <h3>From</h3>
                      <p>Coneura Technologies Limited<br>2B MAJ.B KADIRI RD, KURUDU Und St. Kurudu, 900109<br>Abuja Nigeria</p>
                  </div>
                  <div class="client-details">
                      <h3>Billing Details</h3>
                      <p>
                            ${`${user?.businessInfo?.businessName}`}<br>
                            ${`${user?.businessInfo?.businessAddress?.street} ${user?.businessInfo?.businessAddress?.city} ${user?.businessInfo?.businessAddress?.zipCode}`}<br>
                            ${`${user?.businessInfo?.businessAddress?.state} ${user?.businessInfo?.businessAddress?.country}`}<br>
                            ${`VAT Number: ${user?.businessInfo?.businessTaxId}`}
                      </p>
                  </div>
              </div>
              <div class="invoice-info">
                  <p>Invoice No : ${invoiceDetail?.invoiceNumber}</p><br>
                  <p>Invoice Date : ${formatDate(new Date(invoiceDetail?.transactionDate), true)}</p>
              </div>
              <table class="items-table">
                  <tr>
                      <th>Item</th>
                      <th>QTY</th>
                      <th>Rate</th>
                      <th>Subtotal</th>
                  </tr>
                  <tr>
                      <td>Billing for Number of Active Users</td>
                      <td>${user?.users.length}</td>
                      <td>$${invoiceDetail?.activeUserCost}</td>
                      <td>$${invoiceDetail.totalFees}</td>
                  </tr>
                  <!-- ... other items ... -->
              </table>
              <table class="summary-table">
                <tr>
                    <td>Subtotal</td>
                    <td>$${invoiceDetail.totalFees}</td>
                </tr>
                <tr>
                    <td>Tax (10%)</td>
                    <td>$${ parseFloat((invoiceDetail.totalFees * 0.10).toFixed(2))}</td>
                </tr>
                <tr>
                    <td>Total</td>
                    <td>$${parseFloat((invoiceDetail.totalFees + (invoiceDetail.totalFees * 0.10)).toFixed(2))}</td>
                </tr>
              </table>
              <div class="footer">
                    <br><br><p>Note: This invoice reflects charges for active users during the billing period as per our user-based pricing model. For any other inquries please contact us support@afanotes.com.</p>
              </div>
          </div>
      </body>
    </html>
    `;

    // Create a container div for the invoice
    const invoiceContainer = document.createElement('div');
    invoiceContainer.innerHTML = invoiceHtml;
    document.body.appendChild(invoiceContainer);

    // Set the container width to match your invoice CSS
    invoiceContainer.style.width = "1000px"; // Adjust as needed

    // Use html2canvas to capture the invoice and convert it to a canvas
    const canvas = await html2canvas(invoiceContainer, {
      scale: 2, // Adjust scale factor to increase quality of the PDF
      useCORS: true // This might be needed to handle CORS issues
    });

    const imgData = canvas.toDataURL('image/jpeg', 1.0);

    // Initialize jsPDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'px',
      format: 'a4'
    });

    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    // Add the canvas image to the PDF
    pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);

    // Download the PDF
    pdf.save(`${user?.businessInfo?.businessName} invoice - no ${invoiceDetail?.invoiceNumber}.pdf`);

    // Clean up and remove the temporary container
    document.body.removeChild(invoiceContainer);
  };

  return (
    <div className="w-full bg-primary rounded-lg py-7 px-2 xs:px-4 sm:px-6 flex flex-col gap-y-4 overflow-hidden">
      <p className="font-[600] text-[19px] px-2 xs:px-5 md:px-7 opacity-80 sm:font-[700]">
        Tax Invoices
      </p>
      <div className="w-[300px] xs:w-full overflow-hidden relative">
        <div className="flex items-center justify-start overflow-x-scroll w-full relative">
          <div className="flex flex-col min-w-[700px] sm:min-w-[800px] w-full">
            <div className="flex bg-[#EFEFEF] py-4 font-bold items-center justify-center rounded-lg">
              <div className="flex-1 text-[15px] xs:text-[16px] text-center opacity-60">
                Date
              </div>
              <div className="flex-1 text-[15px] xs:text-[16px] text-center opacity-60">
                Invoice #
              </div>
              <div className="flex-1 text-[15px] xs:text-[16px] text-center opacity-60">
                Method
              </div>
              <div className="flex-1 text-[15px] xs:text-[16px] text-center opacity-60">
                Total Amount
              </div>
              <div className="flex-1 text-[15px] xs:text-[16px] text-center opacity-60">
                Download
              </div>
            </div>

            {/* Render the current items */}
            {getCurrentItems().map((data: any, i: any) => (
              <div
                key={i}
                className="flex text-textBody text-[14px] xs:text-[16px] text-center border-b-[1px] border-[#dbdbdb]"
              >
                <div className="flex-1 py-5">
                  {new Date(data?.transactionDate).toISOString().split("T")[0]}
                </div>
                <div className="flex-1 py-5">{data?.invoiceNumber}</div>
                <div className="flex-1 py-5">{`${data?.cardType} **** **** **** ${data?.last4Digits}`}</div>
                <div className="flex-1 py-5">{`${data?.currency} ${data?.chargedAmount}`}</div>
                <div className="flex-1 py-5 flex justify-center items-center">
                  <GoDownload
                    className="text-[20px] text-accent cursor-pointer xs:text-[25px]"
                    onClick={async () => {
                      await downloadInvoice(data);
                    }}
                  />
                </div>
              </div>
            ))}
            <div>
              {
                /* Render the empty container */
                getCurrentItems().length === 0 && (
                  <div className="flex w-full items-center justify-between py-7">
                    <Divider
                      w={"100%"}
                      my="xs"
                      variant="dashed"
                      labelPosition="center"
                      label={
                        <>
                          <CgTrashEmpty size={12} />
                          <Box ml={5}>0 invoice to show</Box>
                        </>
                      }
                    />
                  </div>
                )
              }
            </div>
          </div>
        </div>
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-center gap-2 mt-4">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
          <button
            key={pageNum}
            onClick={() => handlePageChange(pageNum)}
            className={`py-1 px-3 rounded ${
              currentPage === pageNum
                ? "bg-gray-light text-gray"
                : "bg-white text-black"
            }`}
          >
            {pageNum}
          </button>
        ))}
      </div>
    </div>
  );
};

export default InvoiceTable;