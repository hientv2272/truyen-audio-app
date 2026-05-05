# Build app mobile cho iOS & Android

Project đã được wrap bằng [Capacitor](https://capacitorjs.com/) — cho phép
đóng gói app web Next.js (sau khi `next build` ra static export) thành app
native iOS và Android, chạy trong WebView nhưng có thể truy cập API native
(camera, push, splash screen, status bar, …) khi cần.

> **Cấu trúc đã có sẵn**
>
> - `capacitor.config.ts` — cấu hình app (`appId = com.nghetruyen.app`)
> - `android/` — Gradle project Android
> - `ios/` — Xcode project iOS
> - `out/` — thư mục static export, được copy vào WebView lúc `cap sync`

---

## 0. Workflow chung

Mỗi lần thay đổi code web, lặp lại 2 bước này trước khi build native:

```bash
npm run build      # next build → sinh thư mục out/
npx cap sync       # copy out/ vào android/ + ios/, đồng bộ plugin
```

Sau đó mở project native bằng:

```bash
npx cap open android    # mở Android Studio
npx cap open ios        # mở Xcode (macOS)
```

Hoặc build/chạy trực tiếp bằng CLI:

```bash
npx cap run android     # chạy trên thiết bị Android đang cắm USB
npx cap run ios         # chạy trên simulator iOS
```

---

## 1. Build Android (Linux / macOS / Windows)

### Yêu cầu

- **Node.js 18+** (đã có nếu bạn build được web)
- **JDK 21** (Capacitor 8 yêu cầu Java 21, không phải 17)
- **Android SDK** với:
  - `platform-tools`
  - `platforms;android-36`
  - `build-tools;36.0.0`
- (Khuyến nghị) **Android Studio** — quản lý SDK + chạy emulator dễ dàng

### Cài Android SDK qua command-line tools (nếu không dùng Android Studio)

```bash
# 1. Tải command-line tools (Linux ví dụ)
mkdir -p $HOME/android-sdk/cmdline-tools
curl -sL -o cmdline-tools.zip \
  https://dl.google.com/android/repository/commandlinetools-linux-11076708_latest.zip
unzip cmdline-tools.zip -d $HOME/android-sdk/cmdline-tools
mv $HOME/android-sdk/cmdline-tools/cmdline-tools \
   $HOME/android-sdk/cmdline-tools/latest

# 2. Set biến môi trường (thêm vào ~/.bashrc hoặc ~/.zshrc)
export ANDROID_HOME=$HOME/android-sdk
export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools

# 3. Cài SDK packages + accept licenses
yes | sdkmanager --licenses
sdkmanager "platform-tools" "platforms;android-36" "build-tools;36.0.0"

# 4. (Linux) cài JDK 21
sudo apt install -y openjdk-21-jdk-headless
export JAVA_HOME=/usr/lib/jvm/java-21-openjdk-amd64
```

### Build APK debug (chạy trên máy thật / emulator)

```bash
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
# APK ở: android/app/build/outputs/apk/debug/app-debug.apk
```

Cài APK lên thiết bị Android (kết nối USB, bật USB debugging):

```bash
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

### Build AAB release (lên Google Play)

```bash
# 1. Tạo keystore (chỉ làm 1 lần, giữ an toàn)
keytool -genkeypair -v -storetype PKCS12 \
  -keystore ~/nghetruyen-release.keystore \
  -alias nghetruyen -keyalg RSA -keysize 2048 -validity 10000

# 2. Khai báo keystore trong android/key.properties (KHÔNG commit file này)
cat > android/key.properties <<'EOF'
storeFile=/Users/<bạn>/nghetruyen-release.keystore
storePassword=<mật khẩu keystore>
keyAlias=nghetruyen
keyPassword=<mật khẩu key>
EOF

# 3. Cấu hình signing trong android/app/build.gradle (mở file, thêm
#    signingConfigs.release đọc từ key.properties — xem mục dưới)

# 4. Build AAB
cd android
./gradlew bundleRelease
# AAB ở: android/app/build/outputs/bundle/release/app-release.aab
```

#### Patch `android/app/build.gradle` để ký release

Thêm đoạn này ở đầu file (trước `android { ... }`):

```gradle
def keystorePropertiesFile = rootProject.file("key.properties")
def keystoreProperties = new Properties()
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
}
```

Bên trong block `android { ... }`, thêm:

```gradle
signingConfigs {
    release {
        if (keystorePropertiesFile.exists()) {
            keyAlias keystoreProperties['keyAlias']
            keyPassword keystoreProperties['keyPassword']
            storeFile file(keystoreProperties['storeFile'])
            storePassword keystoreProperties['storePassword']
        }
    }
}
buildTypes {
    release {
        signingConfig signingConfigs.release
        minifyEnabled false
        proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
    }
}
```

Sau đó upload `app-release.aab` lên Google Play Console:
<https://play.google.com/console>

---

## 2. Build iOS (chỉ trên macOS)

> ⚠️ Apple **bắt buộc** dùng Xcode trên macOS để build IPA. Không có cách nào
> build IPA hợp lệ trên Linux/Windows. Nếu bạn không có Mac, có thể dùng:
> - macOS-in-cloud (MacStadium, MacInCloud)
> - GitHub Actions với runner `macos-latest`
> - Codemagic / Bitrise / EAS Build (Expo) — các CI/CD chuyên build iOS

### Yêu cầu (trên macOS)

- **Xcode 15+** (App Store)
- **CocoaPods**: `sudo gem install cocoapods`
- **Node.js 18+**
- **Apple Developer account** (free để test máy thật, $99/năm để publish)

### Build & chạy lên Simulator

```bash
npm run build
npx cap sync ios
cd ios/App
pod install               # cài CocoaPods dependencies
cd ../..
npx cap open ios          # mở Xcode workspace
```

Trong Xcode:

1. Chọn target **App** ở góc trái
2. Tab **Signing & Capabilities** → chọn **Team** (Apple ID của bạn)
3. Chọn simulator (vd: iPhone 15) ở thanh top
4. Bấm **▶ Run** (Cmd+R)

### Build IPA release (lên App Store / TestFlight)

1. Trong Xcode, chọn **Any iOS Device (arm64)** thay vì simulator
2. Menu **Product → Archive**
3. Sau khi archive xong, **Window → Organizer** → chọn archive vừa tạo
4. Bấm **Distribute App** → **App Store Connect** → **Upload**
5. Vào [App Store Connect](https://appstoreconnect.apple.com/) để publish
   build lên TestFlight hoặc submit review

### Build IPA bằng CI (không cần Mac)

Ví dụ với GitHub Actions:

```yaml
# .github/workflows/ios.yml
name: iOS Build
on: [push]
jobs:
  build:
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npm run build
      - run: npx cap sync ios
      - run: cd ios/App && pod install
      - run: |
          cd ios/App
          xcodebuild -workspace App.xcworkspace -scheme App \
            -configuration Release -destination 'generic/platform=iOS' \
            -archivePath build/App.xcarchive archive
```

---

## 3. Cập nhật icon, splash screen, tên app

### Icon & Splash

Dùng plugin [`@capacitor/assets`](https://github.com/ionic-team/capacitor-assets)
để generate tất cả size cần thiết từ 1 file gốc:

```bash
npm install -D @capacitor/assets

# Đặt icon (1024×1024) và splash (2732×2732) vào assets/
mkdir -p assets
cp my-icon.png assets/icon.png
cp my-splash.png assets/splash.png

# Generate cho cả iOS + Android
npx capacitor-assets generate
```

### Tên app & bundle id

Sửa trong `capacitor.config.ts`:

```ts
appId: "com.yourcompany.nghetruyen",  // bundle id, không đổi sau khi publish
appName: "Nghe Truyện",               // tên hiển thị
```

Sau đó chạy `npx cap sync` để áp dụng.

---

## 4. Tích hợp plugin native (tuỳ nhu cầu)

```bash
# Một số plugin phổ biến
npm install @capacitor/preferences          # localStorage persistence native
npm install @capacitor/network              # detect online/offline
npm install @capacitor/share                # share sheet
npm install @capacitor/filesystem           # tải truyện về máy
npm install @capacitor/local-notifications  # nhắc nghe truyện
npm install @capacitor-community/keep-awake # giữ màn hình sáng khi nghe
npx cap sync
```

Trong code TypeScript:

```ts
import { Preferences } from "@capacitor/preferences";
await Preferences.set({ key: "user_token", value: "..." });
```

---

## 5. Lưu ý audio playback trên mobile

App đang dùng thẻ `<audio>` HTML5. Trên iOS có vài giới hạn:

- **Phải có user gesture** đầu tiên để play (đã ổn vì user phải bấm Nghe Truyện)
- **Background audio**: cần thêm `UIBackgroundModes` trong `ios/App/App/Info.plist`:

  ```xml
  <key>UIBackgroundModes</key>
  <array>
    <string>audio</string>
  </array>
  ```

- Trên Android, để giữ audio chạy khi tắt màn hình, dùng plugin
  `@capacitor-community/native-audio` hoặc một MediaSession plugin chuyên dụng.

---

## 6. CI/CD gợi ý

| Mục đích | Công cụ |
|----------|---------|
| Build APK + AAB tự động | GitHub Actions, Bitrise, Codemagic |
| Build IPA + upload TestFlight | Codemagic, EAS Build, GitHub Actions (macOS) |
| OTA update web bundle (không qua store) | [Capacitor Live Updates](https://capacitorjs.com/docs/live-updates), Capgo |

---

## 7. Troubleshooting

| Lỗi | Cách fix |
|-----|----------|
| `error: invalid source release: 21` | JDK đang là 17, set `JAVA_HOME` về JDK 21 |
| `Failed to find Build Tools revision X` | Chạy `sdkmanager "build-tools;36.0.0"` |
| `Failed to find Android SDK` | Set `ANDROID_HOME` hoặc tạo `android/local.properties` chứa `sdk.dir=<path>` |
| `Pod install` báo lỗi version | `cd ios/App && pod repo update && pod install` |
| App trắng trắng khi mở | Quên `npx cap sync` sau khi sửa code web |
| Audio không phát trên iOS | Đảm bảo user gesture đã trigger play trước đó |

---

## 8. Sửa & build nhanh

```bash
# Workflow đầy đủ
npm run build && npx cap sync && npx cap run android   # hoặc ios
```
