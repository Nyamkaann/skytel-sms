import { NextRequest, NextResponse } from "next/server";
import * as XLSX from "xlsx";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "Файл олдсонгүй", details: "Файлыг сонгоод дахин оруулна уу" },
        { status: 400 },
      );
    }

    if (!file.name) {
      return NextResponse.json(
        { error: "Файлын нэр олдсонгүй" },
        { status: 400 },
      );
    }

    // Check file type
    if (!file.name.match(/\.(xlsx|xls|csv)$/i)) {
      return NextResponse.json(
        { error: "Зөвшөөрөгдөх файлын формат: .xlsx, .xls, .csv" },
        { status: 400 },
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    if (buffer.length === 0) {
      return NextResponse.json({ error: "Файл хоосон байна" }, { status: 400 });
    }

    let wb;
    try {
      wb = XLSX.read(buffer, { type: "buffer" });
    } catch (parseError) {
      return NextResponse.json(
        {
          error: "Excel файл унших боломжгүй",
          details: (parseError as Error).message,
        },
        { status: 400 },
      );
    }

    if (!wb.SheetNames || wb.SheetNames.length === 0) {
      return NextResponse.json(
        { error: "Excel файлд шит олдсонгүй" },
        { status: 400 },
      );
    }

    const ws = wb.Sheets[wb.SheetNames[0]];

    if (!ws) {
      return NextResponse.json(
        { error: "Эхний шитийг унших боломжгүй" },
        { status: 400 },
      );
    }

    const data = XLSX.utils.sheet_to_json<string[]>(ws, {
      header: 1,
      defval: "",
    });

    if (!data || data.length === 0) {
      return NextResponse.json(
        { error: "Файлд өгөгдөл олдсонгүй" },
        { status: 400 },
      );
    }

    if (data.length < 2) {
      return NextResponse.json(
        {
          error:
            "Файлд нэмэлт өгөгдөл олдсонгүй (дор хаяж 1 мөр өгөгдөл шаардлагатай)",
        },
        { status: 400 },
      );
    }

    const headers = data[0].map(String);
    const rows = data.slice(1).map((r) => r.map(String));

    return NextResponse.json({ headers, rows, total: rows.length });
  } catch (e) {
    const error = e as Error;
    return NextResponse.json(
      {
        error: "Excel файл унших алдаа",
        details: error.message,
        errorType: error.name,
      },
      { status: 500 },
    );
  }
}
