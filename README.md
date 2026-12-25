<a href="https://tiponzxc.github.io/air-browser/"><img src="docs/assets/cover.jpg" width="100%" alt="Air Browser — лёгкий браузер для Windows и Linux"></a>

<p align="center">
  <a href="https://github.com/tiponzxc/air-browser/releases/download/v0.1.3/Air-Browser-0.1.3-windows-x64-setup.exe"><img src="docs/assets/download-windows.png" width="240" alt="Скачать для Windows x64"></a>
  &nbsp;
  <a href="https://github.com/tiponzxc/air-browser/releases/download/v0.1.3/Air-Browser-0.1.3-linux-x64.tar.gz"><img src="docs/assets/download-linux.png" width="240" alt="Скачать для Linux x64"></a>
</p>
<p align="center">
  <a href="https://tiponzxc.github.io/air-browser/">Сайт браузера</a> ·
  <a href="https://github.com/tiponzxc/air-browser/releases/tag/v0.1.3">Версия 0.1.3</a> ·
  <a href="https://github.com/tiponzxc/air-browser/releases">Все выпуски</a>
</p>

## Что умеет Air Browser

- **Стартовая страница.** Настройте часы, быстрые ссылки, заметки и погоду. Выберите [тему](https://tiponzxc.github.io/air-browser/#themes) или поставьте свою фотографию.
- **Спящие вкладки.** Air выгружает неактивные страницы из памяти, сохраняя вкладки на панели. Время до выгрузки можно изменить.
- **Встроенный чат.** У каждого сайта своя комната. Есть и общий канал. Ник, аватар, текст «О себе» и сообщения публичны в сети Nostr.

## Расход оперативной памяти

Ориентировочно при 10 открытых вкладках без расширений:

| Браузер | Память |
| :--- | ---: |
| **Air Browser** | ≈ 300–500 МБ |
| Firefox | ≈ 1–1,5 ГБ |
| Chrome | ≈ 1,2–2 ГБ |
| Яндекс Браузер | ≈ 1,5–2,2 ГБ |

Цифры примерные и зависят от открытых сайтов, числа вкладок, расширений и версии браузера. Air выгружает неактивные вкладки, поэтому держит в памяти только активные страницы.

## Установка

**Windows 10 / 11 · x64** — запустите [установщик EXE · 26,2 МБ](https://github.com/tiponzxc/air-browser/releases/download/v0.1.3/Air-Browser-0.1.3-windows-x64-setup.exe). Тот же установщик доступен [в ZIP · 26,1 МБ](https://github.com/tiponzxc/air-browser/releases/download/v0.1.3/Air-Browser-0.1.3-windows-x64-setup.zip). У EXE нет подписи Authenticode.

**Linux · x64** — скачайте [архив TAR.GZ · 25,4 МБ](https://github.com/tiponzxc/air-browser/releases/download/v0.1.3/Air-Browser-0.1.3-linux-x64.tar.gz). Нужны glibc 2.39 или новее, GTK 3 и WebKitGTK 4.1. В папке с архивом выполните без `sudo`:

```sh
tar -xzf Air-Browser-0.1.3-linux-x64.tar.gz
./air-browser/install.sh
```

Проверка обновлений: **Настройки → Обновления → Проверить обновления**. В версии 0.1.2 и более ранних установку нужно запустить вручную. С 0.1.3 достаточно нажать «Скачать и установить».

[Контрольные суммы SHA-256](https://github.com/tiponzxc/air-browser/releases/download/v0.1.3/air-browser.json) · [Подпись списка](https://github.com/tiponzxc/air-browser/releases/download/v0.1.3/air-browser.json.sig) · [Сообщить об ошибке](https://github.com/tiponzxc/air-browser/issues/new)

---

© 2026 [tiponzxc](https://github.com/tiponzxc) · [Лицензия](docs/license.txt) · [Авторы материалов](docs/credits.txt)
