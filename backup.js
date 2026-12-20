(function () {
  window.FFAWBackup = {
    exportData() {
      const backup = {};

      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);

        if (key && key.startsWith("ffaw_")) {
          backup[key] = localStorage.getItem(key);
        }
      }

      const blob = new Blob(
        [JSON.stringify(backup, null, 2)],
        { type: "application/json" }
      );

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "ff-ai-world-backup.json";
      link.click();
      URL.revokeObjectURL(url);
    }
  };
})();