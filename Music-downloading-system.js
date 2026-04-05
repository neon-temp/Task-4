// Music class

class Music {
  // Static properties
  static totalDownloads = 120;
  static availableMusic = 40;

  constructor(name, type) {
    this.name = name;
    this.type = type;
    Music.totalDownloads++;
  }

  downloadMusic() {
    if (Music.availableMusic > 0) {
      Music.availableMusic--;
      console.log(`Downloading ${this.name}... a ${this.type} music.`);
      console.log(
        `Download complete! Remaining Music: ${Music.availableMusic}`,
      );
    } else {
      console.log(`sorry, ${this.name} is currently unavailable for download.`);
    }
  }
  // Static method
  static deleteMusic() {
    if (Music.availableMusic > 0) {
      Music.availableMusic--;
      console.log(`Music deleted. Remaining Music: ${Music.availableMusic}`);
    } else {
      console.log("Sorry, this music is not available for deletion.");
    }
  }

  totalDownloads() {
    return Music.totalDownloads;
  }
}

// Person class

class Person {
  // Static property
  static downloadedMusic = 30;

  constructor(name, email) {
    this.name = name;
    this.email = email;
    Person.downloadedMusic++;
  }

  // Instance method
  downloadedMusic() {
    console.log(`${this.name} (ID: ${this.email}) has downloaded music.`);
  }

  listDownloadedmusic() {
    console.log(`${this.name} has downloaded ${Person.downloadedMusic} music.`);
  }
}
// to work in terminal

const song1 = new Music("streets", "Sultry R&B ballad");
const song2 = new Music("Pretty hurts", "power pop and soul ballad");
const song3 = new Music("Freedom", "Gospel Rock, R&B, Hip Hop.");
const Person1 = new Person("Scarlet", "scarlet@examplecom");
const Person2 = new Person("john", "john@examplecom");
const Person3 = new Person("divine", "divine@examplecom");

Person1.downloadedMusic();
song1.downloadMusic();
Person1.listDownloadedmusic();

Person2.downloadedMusic();
song2.downloadMusic();
Person2.listDownloadedmusic();

Person3.downloadedMusic();
song3.downloadMusic();
Person3.listDownloadedmusic();

Music.deleteMusic();
Music.deleteMusic();

console.log(`Total music downloaded: ${Music.totalDownloads}`);
console.log(`Music downloaded by a person: ${Person.downloadedMusic}`);
