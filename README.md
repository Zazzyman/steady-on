# Steady On

A gentle exercise coach that runs in a web browser, for people with one side weaker than the other.

It shows each exercise with a moving figure, gives spoken instructions, and uses the camera to count repeats and give simple tips. Exercises get harder or easier depending on how each session goes.

## Using it

1. Open the page in a browser on a computer, tablet or phone with a camera. The pages are checked at phone, tablet and laptop sizes, but the camera tracking has not been tried on a real phone yet.
2. Choose the weaker side.
3. Go through the list under Setup, Exercises with a physical therapist before the first session.

A session has a short warm-up, the exercises with rests between them, and a cool-down. The page opens with a short sunrise, which a tap or any key skips and Setup can switch off. Setup also has text sizes, reminders, a message from family, a camera check, and a way to save a copy of everything or move it to another device.

After one full session with the internet on, the page can also open and track without it.

## Privacy

- Camera video is analysed in the browser. It is not recorded or uploaded.
- Names, messages, voice messages, settings and progress are saved only in that browser, on that device. None of it is in this repository.
- The page downloads its fonts from Google Fonts, and its body tracking from jsDelivr and Google.

## Limits

- It is not medical advice and does not replace a physical therapist.
- It can't detect a fall or call for help.
- Range percentages are camera estimates.
- Hand, heel and toe exercises are follow-along: the app counts out loud, but the camera doesn't check them.

## Files

`index.html` is the whole app. `sw.js` keeps a copy for when the internet is off, and `manifest.webmanifest` and the icons let it be installed. There is nothing to build.
