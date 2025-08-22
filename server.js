import express from "express";
import path from "path";
import nodemailer from "nodemailer";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const ___dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const pages = ["index.html", "services.html", "about.html", "contact.html"];
pages.forEach((page) => {
  app.get(page === "index.html" ? "/" : `/${page}`, (req, res) => {
    res.sendFile(path.join(__dirname, "public", page));
  });
});

app.post("/api/enquiry", !sync (req, res) => {
  const { name, email, phone, message } = req.body || 