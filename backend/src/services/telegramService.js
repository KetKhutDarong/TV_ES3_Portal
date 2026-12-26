<<<<<<< HEAD
import mongoose from "mongoose";
import QRCode from "qrcode";
import { ENV } from "../config/env.js";

const TELEGRAM_API_BASE = "https://api.telegram.org";
const REQUEST_TIMEOUT_MS = 6000;
const SETTINGS_DOC_ID = "telegram_alerts";
const SETTINGS_COLLECTION = "app_settings";
=======
import mongoose from 'mongoose';
import QRCode from 'qrcode';
import { ENV } from '../config/env.js';

const TELEGRAM_API_BASE = 'https://api.telegram.org';
const REQUEST_TIMEOUT_MS = 6000;
const SETTINGS_DOC_ID = 'telegram_alerts';
const SETTINGS_COLLECTION = 'app_settings';
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9

const DEFAULT_SETTINGS = {
  enabled: true,
  notifyClassStarted: true,
  notifyRoomChange: true,
  notifyLecturerLeave: true,
  notifyMakeUp: true,
  notifyAnnouncements: true,
  includeQrImage: true,
  updatedAt: null,
  updatedByName: null,
};

let cachedSettings = { ...DEFAULT_SETTINGS };
let settingsHydrated = false;
let customTransport = null; // Used only by automated tests

/**
 * Escape HTML special characters for Telegram HTML parse_mode.
 */
export function escapeTelegramHtml(value) {
<<<<<<< HEAD
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
=======
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
}

function isValidChatIdFormat(chatId) {
  if (!chatId) return false;
  return /^-?\d+$/.test(chatId) || /^@[a-zA-Z0-9_]{4,}$/.test(chatId);
}

function normalizeTelegramChatId(rawChatId) {
<<<<<<< HEAD
  return String(rawChatId || "")
    .trim()
    .replace(/[\u2212\u2013\u2014\u2012\uFE63\uFF0D]/g, "-")
    .replace(/\s+/g, "");
}

function getBotConfig() {
  const token = (
    process.env.TELEGRAM_BOT_TOKEN ||
    ENV.TELEGRAM_BOT_TOKEN ||
    ""
  ).trim();
  const chatId = normalizeTelegramChatId(
    process.env.TELEGRAM_CHAT_ID || ENV.TELEGRAM_CHAT_ID || "",
  );
  const envEnabled = process.env.TELEGRAM_ALERTS_ENABLED !== "false";
  const botId = token.includes(":") ? token.split(":")[0].trim() : "";
=======
  return String(rawChatId || '')
    .trim()
    .replace(/[\u2212\u2013\u2014\u2012\uFE63\uFF0D]/g, '-')
    .replace(/\s+/g, '');
}

function getBotConfig() {
  const token = (process.env.TELEGRAM_BOT_TOKEN || ENV.TELEGRAM_BOT_TOKEN || '').trim();
  const chatId = normalizeTelegramChatId(process.env.TELEGRAM_CHAT_ID || ENV.TELEGRAM_CHAT_ID || '');
  const envEnabled = process.env.TELEGRAM_ALERTS_ENABLED !== 'false';
  const botId = token.includes(':') ? token.split(':')[0].trim() : '';
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  const chatIdEqualsBotId = Boolean(botId && chatId && botId === chatId);
  const invalidChatIdFormat = Boolean(chatId && !isValidChatIdFormat(chatId));

  let configurationIssue = null;
  let configurationHint = null;
  if (!token || !chatId) {
<<<<<<< HEAD
    configurationIssue = "MISSING_CREDENTIALS";
    configurationHint =
      "Add TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID to your server environment (.env or Secrets) and restart.";
  } else if (!envEnabled) {
    configurationIssue = "DISABLED_BY_ENV";
    configurationHint =
      "TELEGRAM_ALERTS_ENABLED is set to false on the server.";
  } else if (chatIdEqualsBotId) {
    configurationIssue = "CHAT_ID_IS_BOT_ID";
    configurationHint =
      'TELEGRAM_CHAT_ID is currently set to your bot’s own ID. Replace it with your ES3 group chat ID (usually starts with -100...). Click "Find Group ID" below after sending a message in your group.';
  } else if (invalidChatIdFormat) {
    configurationIssue = "INVALID_CHAT_ID";
    configurationHint =
      "TELEGRAM_CHAT_ID must be a numeric group ID (e.g. -1001234567890) or a public @channelusername.";
=======
    configurationIssue = 'MISSING_CREDENTIALS';
    configurationHint =
      'Add TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID to your server environment (.env or Secrets) and restart.';
  } else if (!envEnabled) {
    configurationIssue = 'DISABLED_BY_ENV';
    configurationHint = 'TELEGRAM_ALERTS_ENABLED is set to false on the server.';
  } else if (chatIdEqualsBotId) {
    configurationIssue = 'CHAT_ID_IS_BOT_ID';
    configurationHint =
      'TELEGRAM_CHAT_ID is currently set to your bot’s own ID. Replace it with your ES3 group chat ID (usually starts with -100...). Click "Find Group ID" below after sending a message in your group.';
  } else if (invalidChatIdFormat) {
    configurationIssue = 'INVALID_CHAT_ID';
    configurationHint =
      'TELEGRAM_CHAT_ID must be a numeric group ID (e.g. -1001234567890) or a public @channelusername.';
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  }

  return {
    token,
    chatId,
    botId,
    envEnabled,
    chatIdEqualsBotId,
    invalidChatIdFormat,
    configurationIssue,
    configurationHint,
<<<<<<< HEAD
    configured: Boolean(
      token &&
      chatId &&
      envEnabled &&
      !chatIdEqualsBotId &&
      !invalidChatIdFormat,
    ),
=======
    configured: Boolean(token && chatId && envEnabled && !chatIdEqualsBotId && !invalidChatIdFormat),
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  };
}

function formatTelegramErrorMessage(rawDescription) {
<<<<<<< HEAD
  const desc = String(rawDescription || "").trim();
  const lower = desc.toLowerCase();
  if (
    lower.includes("bot can't send messages to the bot") ||
    lower.includes("can’t send messages to the bot")
  ) {
    return 'TELEGRAM_CHAT_ID is pointing to a bot instead of your ES3 group. Replace it with your group chat ID (usually starts with -100...) — click "Find Group ID" after posting a message in your group.';
  }
  if (lower.includes("bot can't initiate conversation with a user")) {
    return "Open your bot in Telegram and press Start first, or use your ES3 group chat ID (usually starts with -100...).";
  }
  if (lower.includes("chat not found")) {
    return "Telegram group chat not found. Add the bot to your ES3 group, send a message in the group, and verify TELEGRAM_CHAT_ID.";
  }
  if (lower.includes("bot was kicked") || lower.includes("not a member")) {
    return "The bot is not in the target Telegram group. Re-add the bot to your ES3 group and try again.";
  }
  if (
    lower.includes("not enough rights") ||
    lower.includes("have no rights to send")
  ) {
    return "The bot does not have permission to send messages in this group. Grant Send Messages permission (or make it admin).";
  }
  if (lower.includes("unauthorized")) {
    return "TELEGRAM_BOT_TOKEN is invalid. Copy the exact token from @BotFather and restart the server.";
  }
  return desc || "Failed to deliver alert to Telegram.";
=======
  const desc = String(rawDescription || '').trim();
  const lower = desc.toLowerCase();
  if (lower.includes("bot can't send messages to the bot") || lower.includes('can’t send messages to the bot')) {
    return 'TELEGRAM_CHAT_ID is pointing to a bot instead of your ES3 group. Replace it with your group chat ID (usually starts with -100...) — click "Find Group ID" after posting a message in your group.';
  }
  if (lower.includes("bot can't initiate conversation with a user")) {
    return 'Open your bot in Telegram and press Start first, or use your ES3 group chat ID (usually starts with -100...).';
  }
  if (lower.includes('chat not found')) {
    return 'Telegram group chat not found. Add the bot to your ES3 group, send a message in the group, and verify TELEGRAM_CHAT_ID.';
  }
  if (lower.includes('bot was kicked') || lower.includes('not a member')) {
    return 'The bot is not in the target Telegram group. Re-add the bot to your ES3 group and try again.';
  }
  if (lower.includes('not enough rights') || lower.includes('have no rights to send')) {
    return 'The bot does not have permission to send messages in this group. Grant Send Messages permission (or make it admin).';
  }
  if (lower.includes('unauthorized')) {
    return 'TELEGRAM_BOT_TOKEN is invalid. Copy the exact token from @BotFather and restart the server.';
  }
  return desc || 'Failed to deliver alert to Telegram.';
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
}

function maskChatId(chatId) {
  if (!chatId) return null;
  const str = String(chatId);
<<<<<<< HEAD
  if (str.length <= 4) return "••••";
=======
  if (str.length <= 4) return '••••';
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  return `••••${str.slice(-4)}`;
}

async function hydrateSettings() {
  if (settingsHydrated) return cachedSettings;
<<<<<<< HEAD
  if (process.env.NODE_ENV === "test") {
=======
  if (process.env.NODE_ENV === 'test') {
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    settingsHydrated = true;
    return cachedSettings;
  }
  try {
    if (mongoose.connection?.readyState === 1 && mongoose.connection.db) {
      const doc = await mongoose.connection.db
        .collection(SETTINGS_COLLECTION)
        .findOne({ _id: SETTINGS_DOC_ID });
      if (doc) {
        cachedSettings = {
          enabled: doc.enabled !== false,
          notifyClassStarted: doc.notifyClassStarted !== false,
          notifyRoomChange: doc.notifyRoomChange !== false,
          notifyLecturerLeave: doc.notifyLecturerLeave !== false,
          notifyMakeUp: doc.notifyMakeUp !== false,
          notifyAnnouncements: doc.notifyAnnouncements !== false,
          includeQrImage: doc.includeQrImage !== false,
          updatedAt: doc.updatedAt || null,
          updatedByName: doc.updatedByName || null,
        };
      }
      settingsHydrated = true;
    }
  } catch (err) {
<<<<<<< HEAD
    console.warn(
      "[Telegram] Unable to load settings from MongoDB:",
      err.message,
    );
=======
    console.warn('[Telegram] Unable to load settings from MongoDB:', err.message);
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  }
  return cachedSettings;
}

export async function getTelegramSettings() {
  await hydrateSettings();
  return { ...cachedSettings };
}

<<<<<<< HEAD
export async function updateTelegramSettings(
  partial = {},
  actorName = "Class Monitor",
) {
  await hydrateSettings();
  const allowedKeys = [
    "enabled",
    "notifyClassStarted",
    "notifyRoomChange",
    "notifyLecturerLeave",
    "notifyMakeUp",
    "notifyAnnouncements",
    "includeQrImage",
  ];
  const next = { ...cachedSettings };
  for (const key of allowedKeys) {
    if (typeof partial[key] === "boolean") {
=======
export async function updateTelegramSettings(partial = {}, actorName = 'Class Monitor') {
  await hydrateSettings();
  const allowedKeys = [
    'enabled',
    'notifyClassStarted',
    'notifyRoomChange',
    'notifyLecturerLeave',
    'notifyMakeUp',
    'notifyAnnouncements',
    'includeQrImage',
  ];
  const next = { ...cachedSettings };
  for (const key of allowedKeys) {
    if (typeof partial[key] === 'boolean') {
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
      next[key] = partial[key];
    }
  }
  next.updatedAt = new Date().toISOString();
  next.updatedByName = actorName;
  cachedSettings = next;
  settingsHydrated = true;

<<<<<<< HEAD
  if (
    process.env.NODE_ENV !== "test" &&
    mongoose.connection?.readyState === 1 &&
    mongoose.connection.db
  ) {
    await mongoose.connection.db
      .collection(SETTINGS_COLLECTION)
      .updateOne({ _id: SETTINGS_DOC_ID }, { $set: next }, { upsert: true });
=======
  if (process.env.NODE_ENV !== 'test' && mongoose.connection?.readyState === 1 && mongoose.connection.db) {
    await mongoose.connection.db
      .collection(SETTINGS_COLLECTION)
      .updateOne(
        { _id: SETTINGS_DOC_ID },
        { $set: next },
        { upsert: true }
      );
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  }

  return { ...cachedSettings };
}

export async function getTelegramStatus() {
  const cfg = getBotConfig();
  const settings = await getTelegramSettings();
  return {
    configured: cfg.configured,
    botTokenConfigured: Boolean(cfg.token),
    chatIdConfigured: Boolean(cfg.chatId),
    envEnabled: cfg.envEnabled,
    configurationIssue: cfg.configurationIssue,
    configurationHint: cfg.configurationHint,
    maskedChatId: maskChatId(cfg.chatId),
    settings,
  };
}

/**
 * Discover recent Telegram group/supergroup/channel chat IDs via getUpdates (server-side only).
 * Never exposes TELEGRAM_BOT_TOKEN to the client.
 */
export async function discoverTelegramChats() {
  const cfg = getBotConfig();
  if (!cfg.token) {
    return {
      ok: false,
<<<<<<< HEAD
      error: "TELEGRAM_BOT_TOKEN is not configured on the server yet.",
=======
      error: 'TELEGRAM_BOT_TOKEN is not configured on the server yet.',
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
      chats: [],
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const [updatesRes, meRes] = await Promise.all([
      fetch(`${TELEGRAM_API_BASE}/bot${cfg.token}/getUpdates?limit=50`, {
<<<<<<< HEAD
        method: "GET",
        signal: controller.signal,
      }),
      fetch(`${TELEGRAM_API_BASE}/bot${cfg.token}/getMe`, {
        method: "GET",
=======
        method: 'GET',
        signal: controller.signal,
      }),
      fetch(`${TELEGRAM_API_BASE}/bot${cfg.token}/getMe`, {
        method: 'GET',
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
        signal: controller.signal,
      }).catch(() => null),
    ]);

    const meData = meRes ? await meRes.json().catch(() => ({})) : {};
<<<<<<< HEAD
    const botUsername =
      meData?.ok && meData?.result?.username
        ? `@${meData.result.username}`
        : null;
=======
    const botUsername = meData?.ok && meData?.result?.username ? `@${meData.result.username}` : null;
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9

    const data = await updatesRes.json().catch(() => ({}));
    if (!updatesRes.ok || !data.ok) {
      const rawDesc = data?.description || `HTTP ${updatesRes.status}`;
      const lower = rawDesc.toLowerCase();
      return {
        ok: false,
        botUsername,
<<<<<<< HEAD
        error: lower.includes("webhook is active")
          ? "This bot has an active webhook, so Find Group ID cannot read updates. Disable the webhook or copy the -100... group ID directly."
=======
        error: lower.includes('webhook is active')
          ? 'This bot has an active webhook, so Find Group ID cannot read updates. Disable the webhook or copy the -100... group ID directly.'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
          : formatTelegramErrorMessage(rawDesc),
        chats: [],
      };
    }

    const chatMap = new Map();
    const updates = Array.isArray(data.result) ? data.result : [];
    for (const upd of updates) {
      const candidates = [
        upd?.message?.chat,
        upd?.edited_message?.chat,
        upd?.channel_post?.chat,
        upd?.my_chat_member?.chat,
      ].filter(Boolean);
      for (const chat of candidates) {
        if (!chat?.id) continue;
        const idStr = String(chat.id);
        if (cfg.botId && idStr === cfg.botId) continue; // Exclude the bot itself
        chatMap.set(idStr, {
          id: idStr,
<<<<<<< HEAD
          type: chat.type || "unknown",
          title:
            chat.title ||
            [chat.first_name, chat.last_name].filter(Boolean).join(" ") ||
=======
          type: chat.type || 'unknown',
          title:
            chat.title ||
            [chat.first_name, chat.last_name].filter(Boolean).join(' ') ||
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
            chat.username ||
            idStr,
          username: chat.username || null,
        });
      }
    }

    // Prioritize groups/supergroups/channels first
    const priority = { supergroup: 0, group: 1, channel: 2, private: 3 };
    const chats = Array.from(chatMap.values()).sort(
<<<<<<< HEAD
      (a, b) => (priority[a.type] ?? 9) - (priority[b.type] ?? 9),
=======
      (a, b) => (priority[a.type] ?? 9) - (priority[b.type] ?? 9)
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    );

    return { ok: true, botUsername, chats };
  } catch (err) {
    return {
      ok: false,
      botUsername: null,
<<<<<<< HEAD
      error:
        err?.name === "AbortError"
          ? "Telegram API timeout"
          : "Unable to reach Telegram API",
=======
      error: err?.name === 'AbortError' ? 'Telegram API timeout' : 'Unable to reach Telegram API',
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
      chats: [],
    };
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Test hook to intercept outbound Telegram messages without calling api.telegram.org.
 */
export function __setTelegramTransportForTest(fn) {
<<<<<<< HEAD
  customTransport = typeof fn === "function" ? fn : null;
=======
  customTransport = typeof fn === 'function' ? fn : null;
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
}

export function __resetTelegramSettingsForTest() {
  cachedSettings = { ...DEFAULT_SETTINGS };
  settingsHydrated = true;
}

async function sendRawTelegramMessage(htmlText, options = {}) {
<<<<<<< HEAD
  const text = String(htmlText || "").trim();
  if (!text) {
    return { sent: false, skipped: true, reason: "Empty message" };
=======
  const text = String(htmlText || '').trim();
  if (!text) {
    return { sent: false, skipped: true, reason: 'Empty message' };
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  }

  // Test hook bypasses network & allows unit testing formatting and routing logic
  if (customTransport) {
    return await customTransport({ text, options });
  }

  const cfg = getBotConfig();
  if (!cfg.configured) {
    return {
      sent: false,
      skipped: true,
<<<<<<< HEAD
      error:
        cfg.configurationIssue === "CHAT_ID_IS_BOT_ID" ||
        cfg.configurationIssue === "INVALID_CHAT_ID"
          ? cfg.configurationHint
          : undefined,
      reason: cfg.configurationHint || "Telegram Bot is not configured.",
=======
      error: cfg.configurationIssue === 'CHAT_ID_IS_BOT_ID' || cfg.configurationIssue === 'INVALID_CHAT_ID'
        ? cfg.configurationHint
        : undefined,
      reason: cfg.configurationHint || 'Telegram Bot is not configured.',
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  const postToChat = async (targetChatId) => {
<<<<<<< HEAD
    const response = await fetch(
      `${TELEGRAM_API_BASE}/bot${cfg.token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: targetChatId,
          text: text.slice(0, 4096),
          parse_mode: "HTML",
          disable_web_page_preview: true,
          ...(options.disableNotification
            ? { disable_notification: true }
            : {}),
        }),
        signal: controller.signal,
      },
    );
=======
    const response = await fetch(`${TELEGRAM_API_BASE}/bot${cfg.token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: targetChatId,
        text: text.slice(0, 4096),
        parse_mode: 'HTML',
        disable_web_page_preview: true,
        ...(options.disableNotification ? { disable_notification: true } : {}),
      }),
      signal: controller.signal,
    });
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    const data = await response.json().catch(() => ({}));
    return { response, data };
  };

  try {
    let { response, data } = await postToChat(cfg.chatId);
    let migratedToChatId = null;

    // Auto-retry once if Telegram upgraded the group into a supergroup
    if ((!response.ok || !data.ok) && data?.parameters?.migrate_to_chat_id) {
      migratedToChatId = String(data.parameters.migrate_to_chat_id);
      ({ response, data } = await postToChat(migratedToChatId));
    }

    if (!response.ok || !data.ok) {
      // Never log the bot token or request URL
      const rawDesc = data?.description || `HTTP ${response.status}`;
      let friendly = formatTelegramErrorMessage(rawDesc);
<<<<<<< HEAD
      if (
        rawDesc.toLowerCase().includes("chat not found") &&
        /^\d+$/.test(cfg.chatId)
      ) {
        friendly =
          'Telegram group chat not found (group IDs usually start with -100...). Click "Find Group ID" after sending /start in your ES3 group.';
      }
      console.warn("[Telegram] Send failed:", friendly);
=======
      if (rawDesc.toLowerCase().includes('chat not found') && /^\d+$/.test(cfg.chatId)) {
        friendly =
          'Telegram group chat not found (group IDs usually start with -100...). Click "Find Group ID" after sending /start in your ES3 group.';
      }
      console.warn('[Telegram] Send failed:', friendly);
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
      return { sent: false, skipped: false, error: friendly };
    }

    return {
      sent: true,
      skipped: false,
      messageId: data?.result?.message_id || null,
      migratedToChatId,
    };
  } catch (err) {
<<<<<<< HEAD
    const reason =
      err?.name === "AbortError"
        ? "Telegram API timeout"
        : "Unable to reach Telegram API";
    console.warn("[Telegram] Delivery warning:", reason);
=======
    const reason = err?.name === 'AbortError' ? 'Telegram API timeout' : 'Unable to reach Telegram API';
    console.warn('[Telegram] Delivery warning:', reason);
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    return { sent: false, skipped: false, error: reason };
  } finally {
    clearTimeout(timeout);
  }
}

async function sendRawTelegramPhoto(photoBuffer, captionHtml, options = {}) {
<<<<<<< HEAD
  const caption = String(captionHtml || "")
    .trim()
    .slice(0, 1024);
=======
  const caption = String(captionHtml || '').trim().slice(0, 1024);
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  if (!photoBuffer || !photoBuffer.length) {
    return await sendRawTelegramMessage(captionHtml, options);
  }

  // Test hook bypasses network & allows unit testing photo payload and caption
  if (customTransport) {
    return await customTransport({
      text: caption,
      options: { ...options, hasPhoto: true, photoBuffer },
    });
  }

  const cfg = getBotConfig();
  if (!cfg.configured) {
    return {
      sent: false,
      skipped: true,
      error:
<<<<<<< HEAD
        cfg.configurationIssue === "CHAT_ID_IS_BOT_ID" ||
        cfg.configurationIssue === "INVALID_CHAT_ID"
          ? cfg.configurationHint
          : undefined,
      reason: cfg.configurationHint || "Telegram Bot is not configured.",
=======
        cfg.configurationIssue === 'CHAT_ID_IS_BOT_ID' ||
        cfg.configurationIssue === 'INVALID_CHAT_ID'
          ? cfg.configurationHint
          : undefined,
      reason: cfg.configurationHint || 'Telegram Bot is not configured.',
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  const postPhotoToChat = async (targetChatId) => {
    const formData = new FormData();
<<<<<<< HEAD
    formData.append("chat_id", targetChatId);
    formData.append(
      "photo",
      new Blob([photoBuffer], { type: "image/png" }),
      "qr-attendance.png",
    );
    if (caption) {
      formData.append("caption", caption);
      formData.append("parse_mode", "HTML");
    }
    if (options.disableNotification) {
      formData.append("disable_notification", "true");
    }

    const response = await fetch(
      `${TELEGRAM_API_BASE}/bot${cfg.token}/sendPhoto`,
      {
        method: "POST",
        body: formData,
        signal: controller.signal,
      },
    );
=======
    formData.append('chat_id', targetChatId);
    formData.append(
      'photo',
      new Blob([photoBuffer], { type: 'image/png' }),
      'qr-attendance.png'
    );
    if (caption) {
      formData.append('caption', caption);
      formData.append('parse_mode', 'HTML');
    }
    if (options.disableNotification) {
      formData.append('disable_notification', 'true');
    }

    const response = await fetch(`${TELEGRAM_API_BASE}/bot${cfg.token}/sendPhoto`, {
      method: 'POST',
      body: formData,
      signal: controller.signal,
    });
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    const data = await response.json().catch(() => ({}));
    return { response, data };
  };

  try {
    let { response, data } = await postPhotoToChat(cfg.chatId);
    let migratedToChatId = null;

    // Auto-retry once if Telegram upgraded the group into a supergroup
    if ((!response.ok || !data.ok) && data?.parameters?.migrate_to_chat_id) {
      migratedToChatId = String(data.parameters.migrate_to_chat_id);
      ({ response, data } = await postPhotoToChat(migratedToChatId));
    }

    if (!response.ok || !data.ok) {
      // Never log the bot token or request URL
      const rawDesc = data?.description || `HTTP ${response.status}`;
      let friendly = formatTelegramErrorMessage(rawDesc);
<<<<<<< HEAD
      if (
        rawDesc.toLowerCase().includes("chat not found") &&
        /^\d+$/.test(cfg.chatId)
      ) {
        friendly =
          'Telegram group chat not found (group IDs usually start with -100...). Click "Find Group ID" after sending /start in your ES3 group.';
      }
      console.warn("[Telegram] Send photo failed:", friendly);
=======
      if (rawDesc.toLowerCase().includes('chat not found') && /^\d+$/.test(cfg.chatId)) {
        friendly =
          'Telegram group chat not found (group IDs usually start with -100...). Click "Find Group ID" after sending /start in your ES3 group.';
      }
      console.warn('[Telegram] Send photo failed:', friendly);
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
      return { sent: false, skipped: false, error: friendly };
    }

    return {
      sent: true,
      skipped: false,
      messageId: data?.result?.message_id || null,
      migratedToChatId,
    };
  } catch (err) {
    const reason =
<<<<<<< HEAD
      err?.name === "AbortError"
        ? "Telegram API timeout"
        : "Unable to reach Telegram API";
    console.warn("[Telegram] Photo delivery warning:", reason);
=======
      err?.name === 'AbortError' ? 'Telegram API timeout' : 'Unable to reach Telegram API';
    console.warn('[Telegram] Photo delivery warning:', reason);
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    return { sent: false, skipped: false, error: reason };
  } finally {
    clearTimeout(timeout);
  }
}

async function shouldSendEvent(toggleKey) {
  const settings = await getTelegramSettings();
  if (!settings.enabled) return false;
  if (toggleKey && settings[toggleKey] === false) return false;
  return true;
}

function getPortalUrlLine() {
<<<<<<< HEAD
  const baseUrl = ENV.FRONTEND_URL || "";
  if (!baseUrl || !/^https?:\/\//i.test(baseUrl)) return "";
  return `\n🔗 <a href="${escapeTelegramHtml(baseUrl)}">Open ES3 Portal</a>`;
}

function getScannerUrlLine(checkinUrl = "") {
  let baseUrl = "";
  if (checkinUrl && /^https?:\/\//i.test(checkinUrl)) {
    try {
      baseUrl = new URL(checkinUrl).origin;
    } catch {
      baseUrl = "";
    }
  }
  if (!baseUrl) {
    baseUrl = (ENV.FRONTEND_URL || "").replace(/\/+$/, "");
  }
  if (!baseUrl || !/^https?:\/\//i.test(baseUrl)) return "";
  return `\n📷 <a href="${escapeTelegramHtml(`${baseUrl}/?open=scanner`)}">Open Attendance Scanner</a>\n🔗 <a href="${escapeTelegramHtml(baseUrl)}">Open ES3 Portal</a>`;
}

=======
  const baseUrl = ENV.FRONTEND_URL || '';
  if (!baseUrl || !/^https?:\/\//i.test(baseUrl)) return '';
  return `\n🔗 <a href="${escapeTelegramHtml(baseUrl)}">Open ES3 Portal</a>`;
}

>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
/**
 * 1. Class Started / Restored Alert
 * Sends the QR code PNG image with bilingual caption when includeQrImage is enabled (default: true).
 * When includeQrImage is disabled, sends text-only without qrSecret or live secretCode.
 */
export async function sendClassStartedAlert({
  subject,
  session,
  linkedSessions = [],
  isRestored = false,
<<<<<<< HEAD
  checkinUrl = "",
}) {
  if (!(await shouldSendEvent("notifyClassStarted"))) {
    return {
      sent: false,
      skipped: true,
      reason: "Disabled in Telegram settings",
    };
  }
  const all = [session, ...linkedSessions].filter(Boolean);
  const last = all[all.length - 1] || session;
  const timeRange = `${session.startTime || ""}–${last.endTime || ""}`;
  const periodLabels = all
    .map((s) => s.lectureNumber)
    .filter(Boolean)
    .join(" & ");
  const header = isRestored
    ? "🔄 <b>CLASS RESTORED — CHECK-IN LIVE</b>\n<i>ថ្នាក់រៀនបានបើកឡើងវិញ</i>"
    : session.isMakeUp
      ? "📅 <b>MAKE-UP CLASS STARTED</b>\n<i>ថ្នាក់រៀនជំនួសបានចាប់ផ្តើម</i>"
      : "🟢 <b>CLASS STARTED — CHECK-IN LIVE</b>\n<i>ថ្នាក់រៀនបានចាប់ផ្តើម</i>";

  const lines = [
    header,
    "",
    `📘 <b>${escapeTelegramHtml(subject?.code || "ES3")}</b> — ${escapeTelegramHtml(subject?.name || "")}`,
    `🗓 ${escapeTelegramHtml(session.sessionDate || "")}  |  ⏰ ${escapeTelegramHtml(timeRange)}${periodLabels ? ` (${escapeTelegramHtml(periodLabels)})` : ""}`,
    `🏫 Room / បន្ទប់: <b>${escapeTelegramHtml(session.room || subject?.room || "TBA")}</b>`,
=======
  checkinUrl = '',
}) {
  if (!(await shouldSendEvent('notifyClassStarted'))) {
    return { sent: false, skipped: true, reason: 'Disabled in Telegram settings' };
  }
  const all = [session, ...linkedSessions].filter(Boolean);
  const last = all[all.length - 1] || session;
  const timeRange = `${session.startTime || ''}–${last.endTime || ''}`;
  const periodLabels = all.map((s) => s.lectureNumber).filter(Boolean).join(' & ');
  const header = isRestored
    ? '🔄 <b>CLASS RESTORED — CHECK-IN LIVE</b>\n<i>ថ្នាក់រៀនបានបើកឡើងវិញ</i>'
    : session.isMakeUp
    ? '📅 <b>MAKE-UP CLASS STARTED</b>\n<i>ថ្នាក់រៀនជំនួសបានចាប់ផ្តើម</i>'
    : '🟢 <b>CLASS STARTED — CHECK-IN LIVE</b>\n<i>ថ្នាក់រៀនបានចាប់ផ្តើម</i>';

  const lines = [
    header,
    '',
    `📘 <b>${escapeTelegramHtml(subject?.code || 'ES3')}</b> — ${escapeTelegramHtml(subject?.name || '')}`,
    `🗓 ${escapeTelegramHtml(session.sessionDate || '')}  |  ⏰ ${escapeTelegramHtml(timeRange)}${periodLabels ? ` (${escapeTelegramHtml(periodLabels)})` : ''}`,
    `🏫 Room / បន្ទប់: <b>${escapeTelegramHtml(session.room || subject?.room || 'TBA')}</b>`,
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  ];
  if (subject?.lecturer) {
    lines.push(`👨‍🏫 Lecturer: ${escapeTelegramHtml(subject.lecturer)}`);
  }
<<<<<<< HEAD
  lines.push(
    "",
    "Please scan the QR code or enter the code shown on screen in the classroom.",
  );
  const scannerLinks = getScannerUrlLine(checkinUrl);
  if (scannerLinks) lines.push(scannerLinks);

  const captionHtml = lines.join("\n");
=======
  lines.push('', 'Please scan the QR code or enter the code shown on screen in the classroom.');
  const portalLine = getPortalUrlLine();
  if (portalLine) lines.push(portalLine);

  const captionHtml = lines.join('\n');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  const settings = await getTelegramSettings();
  if (settings.includeQrImage !== false && checkinUrl) {
    try {
      const qrBuffer = await QRCode.toBuffer(checkinUrl, {
<<<<<<< HEAD
        type: "png",
        width: 512,
        margin: 2,
        color: { dark: "#0D1424", light: "#ffffff" },
        errorCorrectionLevel: "M",
      });
      return await sendRawTelegramPhoto(qrBuffer, captionHtml);
    } catch (err) {
      console.warn(
        "[Telegram] QR image generation failed, sending text alert:",
        err.message,
      );
=======
        type: 'png',
        width: 512,
        margin: 2,
        color: { dark: '#0D1424', light: '#ffffff' },
        errorCorrectionLevel: 'M',
      });
      return await sendRawTelegramPhoto(qrBuffer, captionHtml);
    } catch (err) {
      console.warn('[Telegram] QR image generation failed, sending text alert:', err.message);
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    }
  }

  return await sendRawTelegramMessage(captionHtml);
}

/**
 * 2. Room Change Alert
 */
export async function sendRoomChangeAlert({
  subject,
  sessionDate,
  startTime,
  endTime,
  previousRoom,
  newRoom,
  note,
}) {
<<<<<<< HEAD
  if (!(await shouldSendEvent("notifyRoomChange"))) {
    return {
      sent: false,
      skipped: true,
      reason: "Disabled in Telegram settings",
    };
  }
  const lines = [
    "🏫 <b>ROOM CHANGE ALERT</b>\n<i>សេចក្តីជូនដំណឹងប្តូរបន្ទប់រៀន</i>",
    "",
    `📘 <b>${escapeTelegramHtml(subject?.code || "ES3")}</b> — ${escapeTelegramHtml(subject?.name || "")}`,
    `🗓 ${escapeTelegramHtml(sessionDate || "Today")}${startTime && endTime ? `  |  ⏰ ${escapeTelegramHtml(startTime)}–${escapeTelegramHtml(endTime)}` : ""}`,
    `📍 ${escapeTelegramHtml(previousRoom || "TBA")}  ➜  <b>${escapeTelegramHtml(newRoom || "TBA")}</b>`,
  ];
  if (note) {
    lines.push("", escapeTelegramHtml(note));
=======
  if (!(await shouldSendEvent('notifyRoomChange'))) {
    return { sent: false, skipped: true, reason: 'Disabled in Telegram settings' };
  }
  const lines = [
    '🏫 <b>ROOM CHANGE ALERT</b>\n<i>សេចក្តីជូនដំណឹងប្តូរបន្ទប់រៀន</i>',
    '',
    `📘 <b>${escapeTelegramHtml(subject?.code || 'ES3')}</b> — ${escapeTelegramHtml(subject?.name || '')}`,
    `🗓 ${escapeTelegramHtml(sessionDate || 'Today')}${startTime && endTime ? `  |  ⏰ ${escapeTelegramHtml(startTime)}–${escapeTelegramHtml(endTime)}` : ''}`,
    `📍 ${escapeTelegramHtml(previousRoom || 'TBA')}  ➜  <b>${escapeTelegramHtml(newRoom || 'TBA')}</b>`,
  ];
  if (note) {
    lines.push('', escapeTelegramHtml(note));
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  }
  const portalLine = getPortalUrlLine();
  if (portalLine) lines.push(portalLine);

<<<<<<< HEAD
  return await sendRawTelegramMessage(lines.join("\n"));
=======
  return await sendRawTelegramMessage(lines.join('\n'));
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
}

/**
 * 3. Lecturer Leave (Class Cancelled / No Class) Alert
 */
export async function sendLecturerLeaveAlert({
  subject,
  sessionDate,
  startTime,
  endTime,
  reason,
  periodLabel,
}) {
<<<<<<< HEAD
  if (!(await shouldSendEvent("notifyLecturerLeave"))) {
    return {
      sent: false,
      skipped: true,
      reason: "Disabled in Telegram settings",
    };
  }
  const lines = [
    "🔴 <b>NO CLASS — LECTURER LEAVE</b>\n<i>ផ្អាកសិក្សា (សាស្ត្រាចារ្យសុំច្បាប់)</i>",
    "",
    `📘 <b>${escapeTelegramHtml(subject?.code || "ES3")}</b> — ${escapeTelegramHtml(subject?.name || "")}`,
    `🗓 ${escapeTelegramHtml(sessionDate || "")}${startTime && endTime ? `  |  ⏰ ${escapeTelegramHtml(startTime)}–${escapeTelegramHtml(endTime)}` : ""}${periodLabel ? ` (${escapeTelegramHtml(periodLabel)})` : ""}`,
    `📝 Reason / មូលហេតុ: ${escapeTelegramHtml(reason || "Lecturer on leave")}`,
    "",
    "No QR attendance check-in is required for this session.",
  ];
  return await sendRawTelegramMessage(lines.join("\n"));
=======
  if (!(await shouldSendEvent('notifyLecturerLeave'))) {
    return { sent: false, skipped: true, reason: 'Disabled in Telegram settings' };
  }
  const lines = [
    '🔴 <b>NO CLASS — LECTURER LEAVE</b>\n<i>ផ្អាកសិក្សា (សាស្ត្រាចារ្យសុំច្បាប់)</i>',
    '',
    `📘 <b>${escapeTelegramHtml(subject?.code || 'ES3')}</b> — ${escapeTelegramHtml(subject?.name || '')}`,
    `🗓 ${escapeTelegramHtml(sessionDate || '')}${startTime && endTime ? `  |  ⏰ ${escapeTelegramHtml(startTime)}–${escapeTelegramHtml(endTime)}` : ''}${periodLabel ? ` (${escapeTelegramHtml(periodLabel)})` : ''}`,
    `📝 Reason / មូលហេតុ: ${escapeTelegramHtml(reason || 'Lecturer on leave')}`,
    '',
    'No QR attendance check-in is required for this session.',
  ];
  return await sendRawTelegramMessage(lines.join('\n'));
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
}

/**
 * 4. Make-Up Class Scheduled Alert
 */
export async function sendMakeUpScheduledAlert({
  subject,
  missedDate,
  makeUpDate,
  rangeLabel,
  periodsLabel,
  room,
  note,
}) {
<<<<<<< HEAD
  if (!(await shouldSendEvent("notifyMakeUp"))) {
    return {
      sent: false,
      skipped: true,
      reason: "Disabled in Telegram settings",
    };
  }
  const lines = [
    "📅 <b>MAKE-UP CLASS SCHEDULED</b>\n<i>កាលវិភាគថ្នាក់រៀនជំនួស</i>",
    "",
    `📘 <b>${escapeTelegramHtml(subject?.code || "ES3")}</b> — ${escapeTelegramHtml(subject?.name || "")}`,
    `↩️ Missed: ${escapeTelegramHtml(missedDate || "")}`,
    `🗓 New Date: <b>${escapeTelegramHtml(makeUpDate || "")}</b>  |  ⏰ ${escapeTelegramHtml(rangeLabel || "")}${escapeTelegramHtml(periodsLabel || "")}`,
    `🏫 Room / បន្ទប់: <b>${escapeTelegramHtml(room || "TBA")}</b>`,
=======
  if (!(await shouldSendEvent('notifyMakeUp'))) {
    return { sent: false, skipped: true, reason: 'Disabled in Telegram settings' };
  }
  const lines = [
    '📅 <b>MAKE-UP CLASS SCHEDULED</b>\n<i>កាលវិភាគថ្នាក់រៀនជំនួស</i>',
    '',
    `📘 <b>${escapeTelegramHtml(subject?.code || 'ES3')}</b> — ${escapeTelegramHtml(subject?.name || '')}`,
    `↩️ Missed: ${escapeTelegramHtml(missedDate || '')}`,
    `🗓 New Date: <b>${escapeTelegramHtml(makeUpDate || '')}</b>  |  ⏰ ${escapeTelegramHtml(rangeLabel || '')}${escapeTelegramHtml(periodsLabel || '')}`,
    `🏫 Room / បន្ទប់: <b>${escapeTelegramHtml(room || 'TBA')}</b>`,
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  ];
  if (note) {
    lines.push(`📝 Note: ${escapeTelegramHtml(note)}`);
  }
  const portalLine = getPortalUrlLine();
  if (portalLine) lines.push(portalLine);

<<<<<<< HEAD
  return await sendRawTelegramMessage(lines.join("\n"));
=======
  return await sendRawTelegramMessage(lines.join('\n'));
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
}

/**
 * 5. New Announcement Alert
 */
export async function sendAnnouncementAlert({ announcement, subject }) {
<<<<<<< HEAD
  const cat = String(announcement?.category || "GENERAL").toUpperCase();
  const toggleKey =
    cat === "ROOM_CHANGE"
      ? "notifyRoomChange"
      : cat === "CANCELLATION"
        ? "notifyLecturerLeave"
        : "notifyAnnouncements";

  if (!(await shouldSendEvent(toggleKey))) {
    return {
      sent: false,
      skipped: true,
      reason: "Disabled in Telegram settings",
    };
  }

  let header = "📢 <b>NEW ANNOUNCEMENT</b>\n<i>សេចក្តីជូនដំណឹងថ្មី</i>";
  if (cat === "ROOM_CHANGE")
    header = "🏫 <b>ROOM CHANGE NOTICE</b>\n<i>ប្តូរបន្ទប់រៀន</i>";
  else if (cat === "CANCELLATION")
    header =
      "🔴 <b>CLASS CANCELLED / RESCHEDULED</b>\n<i>ផ្អាក ឬលើកម៉ោងសិក្សា</i>";
  else if (cat === "URGENT")
    header = "⚠️ <b>URGENT ALERT</b>\n<i>សេចក្តីជូនដំណឹងបន្ទាន់</i>";
  else if (cat === "EXAM")
    header =
      "📝 <b>EXAM &amp; ASSESSMENT NOTICE</b>\n<i>ការប្រឡង និងកិច្ចការ</i>";

  const lines = [
    header,
    "",
    `<b>${escapeTelegramHtml(announcement?.title || "")}</b>`,
  ];
  if (subject) {
    lines.push(
      `📘 ${escapeTelegramHtml(subject.code)} — ${escapeTelegramHtml(subject.name)}`,
    );
  }
  if (cat === "ROOM_CHANGE" && announcement?.newRoom) {
    lines.push(
      `📍 ${escapeTelegramHtml(announcement.previousRoom || "TBA")}  ➜  <b>${escapeTelegramHtml(announcement.newRoom)}</b>`,
    );
  }
  if (announcement?.effectiveDate) {
    lines.push(
      `🗓 Effective: ${escapeTelegramHtml(announcement.effectiveDate)}`,
    );
  }
  if (announcement?.message) {
    lines.push("", escapeTelegramHtml(announcement.message));
=======
  const cat = String(announcement?.category || 'GENERAL').toUpperCase();
  const toggleKey =
    cat === 'ROOM_CHANGE'
      ? 'notifyRoomChange'
      : cat === 'CANCELLATION'
      ? 'notifyLecturerLeave'
      : 'notifyAnnouncements';

  if (!(await shouldSendEvent(toggleKey))) {
    return { sent: false, skipped: true, reason: 'Disabled in Telegram settings' };
  }

  let header = '📢 <b>NEW ANNOUNCEMENT</b>\n<i>សេចក្តីជូនដំណឹងថ្មី</i>';
  if (cat === 'ROOM_CHANGE') header = '🏫 <b>ROOM CHANGE NOTICE</b>\n<i>ប្តូរបន្ទប់រៀន</i>';
  else if (cat === 'CANCELLATION') header = '🔴 <b>CLASS CANCELLED / RESCHEDULED</b>\n<i>ផ្អាក ឬលើកម៉ោងសិក្សា</i>';
  else if (cat === 'URGENT') header = '⚠️ <b>URGENT ALERT</b>\n<i>សេចក្តីជូនដំណឹងបន្ទាន់</i>';
  else if (cat === 'EXAM') header = '📝 <b>EXAM &amp; ASSESSMENT NOTICE</b>\n<i>ការប្រឡង និងកិច្ចការ</i>';

  const lines = [header, '', `<b>${escapeTelegramHtml(announcement?.title || '')}</b>`];
  if (subject) {
    lines.push(`📘 ${escapeTelegramHtml(subject.code)} — ${escapeTelegramHtml(subject.name)}`);
  }
  if (cat === 'ROOM_CHANGE' && announcement?.newRoom) {
    lines.push(
      `📍 ${escapeTelegramHtml(announcement.previousRoom || 'TBA')}  ➜  <b>${escapeTelegramHtml(announcement.newRoom)}</b>`
    );
  }
  if (announcement?.effectiveDate) {
    lines.push(`🗓 Effective: ${escapeTelegramHtml(announcement.effectiveDate)}`);
  }
  if (announcement?.message) {
    lines.push('', escapeTelegramHtml(announcement.message));
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  }
  const portalLine = getPortalUrlLine();
  if (portalLine) lines.push(portalLine);

<<<<<<< HEAD
  return await sendRawTelegramMessage(lines.join("\n"));
=======
  return await sendRawTelegramMessage(lines.join('\n'));
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
}

/**
 * 6. Manual Quick Broadcast from Monitor
 */
export async function sendManualBroadcast({ title, message, authorName }) {
  const lines = [
    `📣 <b>${escapeTelegramHtml(title)}</b>`,
<<<<<<< HEAD
    "",
    escapeTelegramHtml(message),
    "",
    `<i>Sent by ${escapeTelegramHtml(authorName || "Class Monitor")} via ES3 Portal</i>`,
  ];
  return await sendRawTelegramMessage(lines.join("\n"));
=======
    '',
    escapeTelegramHtml(message),
    '',
    `<i>Sent by ${escapeTelegramHtml(authorName || 'Class Monitor')} via ES3 Portal</i>`,
  ];
  return await sendRawTelegramMessage(lines.join('\n'));
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
}

/**
 * 7. Connection Test Alert
 */
export async function sendTestAlert({ triggeredBy }) {
<<<<<<< HEAD
  const nowStr = new Date().toISOString().replace("T", " ").slice(0, 19);
  const lines = [
    "✅ <b>ES3 Telegram Alerts Connected!</b>",
    "<i>ប្រព័ន្ធជូនដំណឹង Telegram ថ្នាក់ ES3 ដំណើរការបានត្រឹមត្រូវ!</i>",
    "",
    `Triggered by: ${escapeTelegramHtml(triggeredBy || "Class Monitor")}`,
    `Time (UTC): ${escapeTelegramHtml(nowStr)}`,
    "",
    "This group will now receive Class Started, Room Change, Lecturer Leave, Make-Up Class, and Announcement alerts.",
  ];
  return await sendRawTelegramMessage(lines.join("\n"));
=======
  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 19);
  const lines = [
    '✅ <b>ES3 Telegram Alerts Connected!</b>',
    '<i>ប្រព័ន្ធជូនដំណឹង Telegram ថ្នាក់ ES3 ដំណើរការបានត្រឹមត្រូវ!</i>',
    '',
    `Triggered by: ${escapeTelegramHtml(triggeredBy || 'Class Monitor')}`,
    `Time (UTC): ${escapeTelegramHtml(nowStr)}`,
    '',
    'This group will now receive Class Started, Room Change, Lecturer Leave, Make-Up Class, and Announcement alerts.',
  ];
  return await sendRawTelegramMessage(lines.join('\n'));
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
}
