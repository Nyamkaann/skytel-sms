import { NextRequest, NextResponse } from "next/server";
import * as XLSX from "xlsx";

export async function GET() {
  try {
    // Create a new workbook
    const wb = XLSX.utils.book_new();

    // Sample data
    const sampleData = [
      {
        "Утасны дугаар": "80123456",
        Зурвас: "Сайн байна уу! Энэ бол туршилтын зурвас юм.",
      },
      {
        "Утасны дугаар": "80234567",
        Зурвас: "Шинэ урамшил - 50% хөлөлт авна уу!",
      },
      {
        "Утасны дугаар": "80345678",
        Зурвас: "Та манай үйлчилгээг ашиглаж байгаа талаар баярлалаа.",
      },
      {
        "Утасны дугаар": "80456789",
        Зурвас: "Итгэмжлэлийн үнэлгээ авна уу",
      },
      {
        "Утасны дугаар": "80567890",
        Зурвас: "Шинэ бүтээгдэхүүн сонирхож байна уу?",
      },
    ];

    // Create worksheet
    const ws = XLSX.utils.json_to_sheet(sampleData);

    // Set column widths
    ws["!cols"] = [
      { wch: 15 }, // Phone number column
      { wch: 40 }, // Message column
    ];

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(wb, ws, "SMS");

    // Generate Excel file buffer
    const buf = XLSX.write(wb, { bookType: "xlsx", type: "buffer" });

    // Return file as response
    return new NextResponse(buf, {
      status: 200,
      headers: {
        "Content-Disposition": 'attachment; filename="skytel-sms-sample.xlsx"',
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      },
    });
  } catch (error) {
    const err = error as Error;
    console.error("Error generating Excel file:", err);
    return NextResponse.json(
      {
        error: "Excel файл үүсгэхэд алдаа гарлаа",
        details: err.message,
        errorType: err.name,
      },
      { status: 500 },
    );
  }
}
