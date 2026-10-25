import { format } from "date-fns";
import invoiceDetails from "../app/invoiceDetails/[id]";
import { formatCurrency } from "./formatCurrency";

interface InvoiceItem {
  id: string;
  description: string;
  price: number;
  quantity: number;
  amount: number;
}

interface invoiceDetails {
  invoiceNumber: string;
  createdAt: string;
  clientName: string;

  items: InvoiceItem[];
  note: string;
  totalAmount: number;
  discount: string;
  discountValue: number;
  finalTotal: number;
}

interface profile {
  brandName: string;
  address: string;
  email: string;
  phoneNumber: string;
}

export const generateInvoiceHTML = (
  invoiceDetails: invoiceDetails,
  profile: profile,
): string => {
  return `
    <!DOCTYPE html>

    <html>

      <head>

        <meta charset="UTF-8" />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />

        <title>Invoice</title>

        <style>

          * {
            box-sizing: border-box;
          }

          body {

            margin: 0;

            padding: 30px;

            background: #ffffff;

            font-family: Arial, Helvetica, sans-serif;

            color: #222222;

          }

          .invoice-container {

            width: 100%;

            max-width: 800px;

            margin: 0 auto;

            background: #ffffff;

          }

          /*
          =====================================

          /*
          =====================================
          HEADER
          =====================================
          */

          .header {

            display: flex;

            justify-content: space-between;

            align-items: flex-start;

            margin-bottom: 30px;

          }

          .company-section {

            flex: 1;

          }

          .company-name {

            margin: 0 0 18px 0;

            font-size: 32px;

            font-weight: 700;

            color: #1565D8;

          }

          .company-info {

            display: flex;

            align-items: center;

            margin-bottom: 10px;

            font-size: 15px;

            color: #444444;

          }

          .company-info .icon {

            width: 20px;

            margin-right: 10px;

            color: #1565D8;

            font-size: 16px;

          }

          /*
          =====================================
          INVOICE DETAILS
          =====================================
          */

          .invoice-details {

            text-align: right;

          }

          .invoice-title {

            margin: 0;

            font-size: 48px;

            font-weight: 900;

            letter-spacing: 2px;

            color: #1565D8;

          }

          .invoice-number {

            margin-top: 12px;

            font-size: 20px;

            font-weight: 700;

          }

          .invoice-date {

            margin-top: 8px;

            font-size: 15px;

            color: #555555;

          }

          /*
          =====================================
          BILL TO
          =====================================
          */

          .bill-to {

            margin-bottom: 30px;

            padding: 18px;

            background: #F8FAFC;

            border-radius: 10px;

            border-left: 5px solid #1565D8;

          }

          .bill-to-title {

            margin: 0 0 12px 0;

            font-size: 18px;

            font-weight: 700;

            color: #1565D8;

          }

          .customer-name {

            margin-bottom: 8px;

            font-size: 22px;

            font-weight: 700;

            color: #222222;

          }

          .customer-info {

            margin: 0;

            font-size: 16px;

            line-height: 24px;

            color: #555555;

          }

          /*
          =====================================
          INVOICE TABLE
          =====================================
          */

          .table-container {

            width: 100%;

            margin-bottom: 30px;

            overflow: hidden;

            border: 1px solid #E5E7EB;

            border-radius: 10px;

          }

          table {

            width: 100%;

            border-collapse: collapse;

          }

          thead {

            background: #1565D8;

          }

          th {

            padding: 14px 12px;

            color: #ffffff;

            font-size: 14px;

            font-weight: 700;

            text-align: center;

          }

          th:first-child {

            width: 40%;

            text-align: left;

          }

          td {

            padding: 15px 12px;

            font-size: 14px;

            text-align: center;

            border-bottom: 1px solid #F1F5F9;

          }

          td:first-child {

            text-align: left;

          }

          tr:last-child td {

            border-bottom: none;

          }

          .item-description {

            font-weight: 700;

            color: #222222;

          }

          .item-quantity,

          .item-price,

          .item-amount {

            color: #333333;

          }

          /*
          =====================================
          TOTAL SECTION
          =====================================
          */

          .totals-container {

            width: 55%;

            margin-left: auto;

            margin-top: 25px;

          }

          .total-row {

            display: flex;

            justify-content: space-between;

            margin-bottom: 12px;

            font-size: 16px;

          }

          .total-label {

            font-weight: 600;

            color: #444444;

          }

          .total-value {

            font-weight: 600;

            color: #222222;

          }

          .grand-total {

            display: flex;

            justify-content: space-between;

            align-items: center;

            margin-top: 10px;

            padding: 14px 16px;

            background: #1565D8;

            border-radius: 8px;

          }

          .grand-total-label,

          .grand-total-value {

            color: #ffffff;

            font-size: 18px;

            font-weight: 700;

          }

          /*
          =====================================
          SIGNATURE
          =====================================
          */

          .signature-container {

            margin-top: 40px;

            text-align: center;

          }

          .thank-you {

            font-size: 18px;

            font-weight: 700;

            color: #1565D8;

          }

          .message {

            width: 80%;

            margin: 8px auto 0 auto;

            font-size: 15px;

            line-height: 22px;

            color: #666666;

          }

          .signature {

            margin-top: 30px;

            font-family: cursive;

            font-size: 40px;

            color: #222222;

          }

          .signature-line {

            width: 220px;

            height: 1px;

            margin: 5px auto 0 auto;

            background: #CFCFCF;

          }

          /*
          =====================================
          PRINT SETTINGS
          =====================================
          */

          @media print {

            body {

              padding: 0;

            }

            .invoice-container {

              max-width: none;

            }

          }

        </style>

      </head>

      <body>

        <div class="invoice-container">

          <!-- HEADER -->

          <div class="header">

            <div class="company-section">

              <h1 class="company-name">
                ${profile.brandName}
              </h1>


              <div class="company-info">

                <span class="icon">
                  📍
                </span>

                <span>
                  ${profile.address}
                </span>

              </div>


              <div class="company-info">

                <span class="icon">
                  ✉
                </span>

                <span>
                  ${profile.email}
                </span>

              </div>


              <div class="company-info">

                <span class="icon">
                  ☎
                </span>

                <span>
                  ${profile.phoneNumber}
                </span>

              </div>

            </div>


            <div class="invoice-details">

              <h2 class="invoice-title">
                INVOICE
              </h2>

              <div class="invoice-date">

                Issue:
                ${format(new Date(invoiceDetails.createdAt), "dd/MM,yyyy")}

              </div>

            </div>

          </div>


          <!-- BILL TO -->

          <div class="bill-to">

            <h3 class="bill-to-title">
              Bill To
            </h3>

            <div class="customer-name">

              ${invoiceDetails.clientName}

            </div>

          </div>


          <!-- INVOICE TABLE -->

          <div class="table-container">

            <table>

              <thead>

                <tr>

                  <th>
                    Description
                  </th>

                  <th>
                    Qty
                  </th>

                  <th>
                    Price
                  </th>

                  <th>
                    Amount
                  </th>

                </tr>

              </thead>

              <tbody>

                ${invoiceDetails.items
                  .map(
                    (item) => `

                      <tr>

                        <td class="item-description">

                          ${item.description}

                        </td>

                        <td class="item-quantity">

                          ${item.quantity}

                        </td>

                        <td class="item-price">

                          ${formatCurrency(item.price)}

                        </td>

                        <td class="item-amount">

                          ${formatCurrency(item.amount)}

                        </td>

                      </tr>

                    `,
                  )
                  .join("")}

              </tbody>

            </table>

          </div>


          <!-- TOTALS -->

          <div class="totals-container">

            <div class="total-row">

              <span class="total-label">

                Sub Total

              </span>

              <span class="total-value">

                ${formatCurrency(invoiceDetails.totalAmount)}

              </span>

            </div>


            <div class="total-row">

              <span class="total-label">

                Discount (${invoiceDetails.discount})

              </span>

              <span class="total-value">

                - ${formatCurrency(invoiceDetails.discountValue)}

              </span>

            </div>


            <div class="grand-total">

              <span class="grand-total-label">

                Grand Total

              </span>

              <span class="grand-total-value">

                ${formatCurrency(invoiceDetails.finalTotal)}

              </span>

            </div>

          </div>


          <!-- SIGNATURE -->

          <div class="signature-container">

            <div class="thank-you">

              Thank you for choosing
              ${profile.brandName}.

            </div>


            <div class="message">

              We appreciate your patronage and look forward
              to serving you again.

            </div>


            <div class="signature">

              ${profile.brandName}

            </div>


            <div class="signature-line"></div>

          </div>

        </div>

      </body>

    </html>
  `;
};
