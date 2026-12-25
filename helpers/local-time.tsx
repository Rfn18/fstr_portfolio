"use client";

import { useSyncExternalStore } from "react";

const format = () =>
  new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(new Date());

let currentTime = "";

const subscribe = (callback: () => void) => {
  currentTime = format();
  const id = setInterval(() => {
    currentTime = format();
    callback();
  }, 30_000);
  return () => clearInterval(id);
};

const getSnapshot = () => currentTime;
const getServerSnapshot = () => "";

export function LocalTime() {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return <p className="text-sm">{time || "--:--"} UTC+7</p>;
}
