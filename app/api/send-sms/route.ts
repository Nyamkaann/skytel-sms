import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    let requestData;
    try {
      requestData = await req.json();
    } catch (parseError) {
      return NextResponse.json(
        {
          error: "JSON хаалт буруу байна",
          details: (parseError as Error).message,
        },
        { status: 400 },
      );
    }

    const { phoneNumber, message, senderId, smsgwId } = requestData;

    // Validation - check for missing parameters
    if (!phoneNumber) {
      return NextResponse.json(
        { error: "Утасны дугаар дутуу байна" },
        { status: 400 },
      );
    }
    if (!message) {
      return NextResponse.json(
        { error: "Зурвас дутуу байна" },
        { status: 400 },
      );
    }
    if (!senderId) {
      return NextResponse.json(
        { error: "SenderId дутуу байна" },
        { status: 400 },
      );
    }
    if (!smsgwId) {
      return NextResponse.json(
        { error: "SMSGW ID дутуу байна" },
        { status: 400 },
      );
    }

    // Validate parameter types
    if (typeof phoneNumber !== "string") {
      return NextResponse.json(
        { error: "Утасны дугаар текст байх ёстой" },
        { status: 400 },
      );
    }
    if (typeof message !== "string") {
      return NextResponse.json(
        { error: "Зурвас текст байх ёстой" },
        { status: 400 },
      );
    }
    if (typeof senderId !== "string") {
      return NextResponse.json(
        { error: "SenderId текст байх ёстой" },
        { status: 400 },
      );
    }
    if (typeof smsgwId !== "string") {
      return NextResponse.json(
        { error: "SMSGW ID текст байх ёстой" },
        { status: 400 },
      );
    }

    // Validate phone number (Skytel numbers must start with 90, 91, or 96)
    const trimmedPhone = phoneNumber.trim();
    if (!/^(90|91|96)[0-9]{6}$/.test(trimmedPhone)) {
      return NextResponse.json(
        {
          error:
            "Утасны дугаар буруу байна (90, 91, 96-аас эхэлэх 8 оронтой байх ёстой)",
        },
        { status: 400 },
      );
    }

    // Check message length (max 160 characters)
    if (message.length === 0) {
      return NextResponse.json(
        { error: "Зурвас хоосон байх боломжгүй" },
        { status: 400 },
      );
    }
    if (message.length > 160) {
      return NextResponse.json(
        { error: `Зурвас хэт урт байна (${message.length}/160 тэмдэгт)` },
        { status: 400 },
      );
    }

    // Detect if message contains Mongolian (Unicode)
    const isMongolian = /[а-яёА-ЯЁ]/.test(message);

    let url: string;
    if (isMongolian) {
      // Use unicode endpoint for Mongolian
      url = `https://smsgw.skytel.mn/SMSGW-war/unicode?id=${smsgwId}&src=${senderId}&dest=${phoneNumber}&text=${encodeURIComponent(message)}`;
    } else {
      // Use pushsms endpoint for Latin
      url = `https://smsgw.skytel.mn/SMSGW-war/pushsms?id=${smsgwId}&src=${senderId}&dest=${phoneNumber}&text=${encodeURIComponent(message)}`;
    }

    // Send SMS with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000); // 20 second timeout

    const response = await fetch(url, {
      method: "GET",
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const responseText = await response.text();

    // Parse response
    if (responseText.trim() === "OK") {
      return NextResponse.json({
        success: true,
        message: "SMS амжилттай илгээсэн",
        response: responseText,
      });
    } else {
      // It's an error
      return NextResponse.json(
        {
          success: false,
          message: responseText || "SMS илгээхэд алдаа гарлаа",
          response: responseText,
        },
        { status: 400 },
      );
    }
  } catch (e) {
    const error = e as Error;

    // Handle different error types
    if (error.name === "AbortError") {
      return NextResponse.json(
        {
          error: "Цаг хүлээлтийн асуудал",
          details: "Сүлжээний холболт 20 сек-д хариу өгөөгүй",
        },
        { status: 504 },
      );
    }

    if (error.message.includes("JSON")) {
      return NextResponse.json(
        { error: "JSON хаалт буруу байна", details: error.message },
        { status: 400 },
      );
    }

    if (error.message.includes("fetch") || error.message.includes("network")) {
      return NextResponse.json(
        {
          error: "Сүлжээний алдаа",
          details: "Skytel API серверт холбогдоход алдаа гарлаа",
        },
        { status: 502 },
      );
    }

    // Generic error
    return NextResponse.json(
      {
        error: "SMS илгээхэд алдаа гарлаа",
        details: error.message,
        errorType: error.name,
      },
      { status: 500 },
    );
  }
}
