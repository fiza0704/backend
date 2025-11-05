const fs = require('fs');
const filePath = 'notes.txt';

// -------------------- CREATE --------------------
fs.writeFile(filePath, 'Hello! This is my first note created using Node.js.', (err) => {
  if (err) throw err;
  console.log('✅ File created with initial content.');

  // -------------------- READ --------------------
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) throw err;
    console.log('\n📖 File content after creation:');
    console.log(data);

    // -------------------- UPDATE --------------------
    fs.appendFile(filePath, '\nHere is an extra line I just added.', (err) => {
      if (err) throw err;
      console.log('\n✏️ File updated with new content.');

      // -------------------- READ AGAIN --------------------
      fs.readFile(filePath, 'utf8', (err, updatedData) => {
        if (err) throw err;
        console.log('\n📖 File content after update:');
        console.log(updatedData);
      });
    });
  });
});
