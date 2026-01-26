import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactFormSchema } from "@shared/schema";

async function sendEmail(data: {
  name: string;
  email: string;
  phone?: string;
  service: string;
  message: string;
}) {
  const ZEPTOMAIL_TOKEN = process.env.ZEPTOMAIL_TOKEN;
  
  if (!ZEPTOMAIL_TOKEN) {
    console.log("ZeptoMail token not configured, logging email instead:");
    console.log("Contact form submission:", data);
    return { success: true, message: "Email logged (token not configured)" };
  }

  const serviceLabels: Record<string, string> = {
    yoga: "Irina House - Yoga",
    photography: "Irina Floating Dress - Photography",
    general: "General Enquiry"
  };

  const emailBody = `
    <h2>New Contact Form Submission</h2>
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Phone:</strong> ${data.phone || "Not provided"}</p>
    <p><strong>Service:</strong> ${serviceLabels[data.service] || data.service}</p>
    <p><strong>Message:</strong></p>
    <p>${data.message.replace(/\n/g, "<br>")}</p>
  `;

  try {
    const response = await fetch("https://api.zeptomail.com/v1.1/email", {
      method: "POST",
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "Authorization": ZEPTOMAIL_TOKEN
      },
      body: JSON.stringify({
        from: {
          address: "noreply@irinastudio.co.za",
          name: "Irina Studio Website"
        },
        to: [
          {
            email_address: {
              address: "hello@irinastudio.co.za",
              name: "Irina Studio"
            }
          }
        ],
        subject: `New Enquiry: ${serviceLabels[data.service] || "General"} - ${data.name}`,
        htmlbody: emailBody,
        reply_to: [
          {
            address: data.email,
            name: data.name
          }
        ]
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("ZeptoMail API error:", errorText);
      throw new Error("Failed to send email");
    }

    return { success: true, message: "Email sent successfully" };
  } catch (error) {
    console.error("Email sending error:", error);
    throw error;
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = contactFormSchema.parse(req.body);
      
      await sendEmail(validatedData);
      
      res.json({ success: true, message: "Thank you for your enquiry. We'll be in touch soon!" });
    } catch (error) {
      if (error instanceof Error && error.name === "ZodError") {
        res.status(400).json({ success: false, message: "Invalid form data" });
      } else {
        console.error("Contact form error:", error);
        res.status(500).json({ success: false, message: "Failed to process your enquiry. Please try again." });
      }
    }
  });

  return httpServer;
}
