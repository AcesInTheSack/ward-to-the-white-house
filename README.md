# Ward to the White House (iOS)

The iPhone app wraps the web game in a native shell with Capacitor. All art, music and fonts are bundled, so the app runs offline.

## Updating the game

The game itself is `www/index.html`. To pull in a new version of the web demo:

    python3 scripts/sync_from_demo.py path/to/demo/index.html

Art goes in `www/icons/` and music in `www/music/`.

## Sending a build to TestFlight

Open the Actions tab, choose **TestFlight**, then **Run workflow**. GitHub builds the app on a Mac, signs it and uploads it to App Store Connect. The build number is the run number.

The workflow needs four repository secrets (Settings > Secrets and variables > Actions):

| Secret | Value |
|---|---|
| `APP_STORE_CONNECT_API_KEY` | The full text of the `.p8` key file |
| `APP_STORE_CONNECT_KEY_ID` | The key's ID |
| `APP_STORE_CONNECT_ISSUER_ID` | The issuer ID shown above the key list |
| `APPLE_TEAM_ID` | Your Apple developer team ID |

The app must already exist in App Store Connect with bundle ID `com.orcritters.wardtothewhitehouse`.

Bundle ID: `com.orcritters.wardtothewhitehouse` · Home screen name: Ward to WH · iPhone only, portrait.
