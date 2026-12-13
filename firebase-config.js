/* BoothFlow live-sync configuration.
 *
 * To turn on live sync for everyone:
 *   1. Create a free Firebase project at https://console.firebase.google.com
 *   2. Build > Realtime Database > Create Database (any region).
 *   3. In the Rules tab, paste the contents of database.rules.json, Publish.
 *   4. Copy the database URL shown at the top of the Data tab
 *      (looks like https://your-project-default-rtdb.asia-southeast1.firebasedatabase.app
 *       or https://your-project-default-rtdb.firebaseio.com)
 *   5. Paste it between the quotes below, save, and re-upload this file.
 *
 * Leave databaseURL empty ("") to run in local-only mode: the app then works
 * exactly as before, saving only in the current browser (localStorage).
 *
 * This URL is not a password — anyone who has the app link can read it.
 * Access is controlled by the Realtime Database rules, not by hiding this
 * file. See the README "Live sync" section for the honest security note.
 */
window.BOOTHFLOW_FIREBASE = {
  databaseURL: "https://boothflow-5f429-default-rtdb.asia-southeast1.firebasedatabase.app"
};
