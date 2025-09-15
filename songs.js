// songs.js
// NOTE: Put actual MP3s in /audio and images in /images with these filenames
const songs = [
  { title: "Ishq Hai",
        artist: "Amarabha Banerjee, Anurag Saikia, Raj Shekhar, Varun Jain, Madhubanti Bagchi, Romy",
        src:"audio/Ishq _Hai.mp3", 
        image: "images/ishq hai.jpg" },
  { title: 
    "Channa Ve", 
    artist: "Akhil Sachdeva, Mansheel Gujral", 
    src: "audio/ChannaVe.mp3", 
    image: 
    "images/channa ve.jpg" },
  { title: 
    "Jogi", 
    artist: "Yasser Desai, Akanksha Sharma", 
    src: "audio/Jogi.mp3", 
    image: "images/jogi.jpg" },
  { title: 
    "Zaalima", 
    artist: "Harshdeep Kaur, Arijit Singh", 
    src: "audio/Zaalima.mp3", 
    image: "images/zaalima.jpg" },
  { title: 
    "Jugraafiya", 
    artist: " Udit Narayan, Shreya Ghoshal", 
    src: "audio/Jugraafiya.mp3", 
    image: "images/jugraphiya.jpg" },
  { title: 
    "Laila Laila", 
    artist: "Raftaar, Amit Trivedi", 
    src: "audio/Laila_Laila.mp3", 
    image: "images/laila laila.jpg" },

  { title: "Maiyya Mainu", 
    artist: "Sachet–Parampara", 
    src: "audio/Maiyya_Mainu.mp3", 
    image: "images/maiya mainu.jpg" },

  { title: "Phir Bhi Tumko Chahunga", 
    artist: "Arijit Singh, Shashaa Tirupati", 
    src: "audio/PhirBhiTumko_Chaahunga.mp3", 
    image: "images/phir bhi tumko chahunga.jpg" },

  { title: "Sapphire", 
    artist: "Ed Sheeran, arijit singh", 
    src: "audio/Sapphire-(Raag.Fm).mp3", 
    image: "images/sapphire.jpg" },

  { title: "Sweetheart", 
    artist: "Dev Negi, Payal Dev, Asees Kaur, Vishal Mishra", 
    src: "audio/Sweetheart.mp3", 
    image: "images/sweetheart.jpg" },

  { title: "Teri Hogaiyaan", 
    artist: "Vishal Mishra", 
    src: "audio/TeriHogaiyaan.mp3", 
    image: "images/teri hogauyaan.jpg" },


  { title: "Thoda Thoda Pyar Hai", 
    artist: "Nilesh Ahuja, Kumaar,Stebin Ben", 
    src: "audio/ThodaThodaPyaar.mp3", 
    image: "images/thoda hoda pyar.jpg" },

  { title: "Apna Bana Le", 
    artist: "Arijit Singh", 
    src: "audio/ApnaBanaLe.mp3", 
    image: "images/apna bana le.jpg" },

  { title: "Bairiyaa", 
    artist: "Atif Aslam", 
    src: "audio/Bairiyaa.mp3", 
    image: "images/bairiyaan.jpg" },

  { title: "Dagabaaz Re", 
    artist: "Rahat Fateh Ali Khan, Shreya Ghoshal", 
    src: "audio/DagabaazRe.mp3", 
    image: "images/dagabaaz re.jpg" },

  { title: "Guzarish", 
    artist: "Javed Ali, Sonu Nigam", 
    src: "audio/Guzarish_Ghajini .mp3", 
    image: "images/guzarish.jpg" },


  { title: "Jaan Ban Gaye", 
    artist: "Mithoon, Vishal Mishra, Asees Kaur", 
    src: "audio/Jaan_Ban_Gaye.mp3", 
    image: "images/jaan ban gaye.jpg" },
    
  { title: "Jashna e Bahara", 
    artist: "Javed Ali", 
    src: "audio/Jashna_e_Bahara .mp3", 
    image: "images/jashna e bahara.jpg" },

  { title: "Kudiye Ni", 
    artist: "Aparshakti Khurana, Neeti Mohan", 
    src: "audio/Kudiye_Ni .mp3", 
    image: "images/kudiye ni.jpg" },

  { title:"Naino Ne Baandhi", 
    artist: "Yasser Desai", 
    src: "audio/Naino_Ne_Baandhi.mp3", 
    image: "images/naino ne bandhi.jpg" },

  { title: "Nazm Nazm", 
    artist: "13. Arko Pravo Mukherjee", 
    src: "audio/Nazm_Nazm.mp3", 
    image: "images/nazm nazm.jpg" },

  { title: "O Meri Laila", 
    artist: " Atif Aslam, Jyotica Tangri", 
    src: "audio/O_Meri_Laila.mp3", 
    image: "images/o meri laila.jpg" },
  
  { title: "Pehle Bhi Main", 
    artist: "Vishal Mishra", 
    src: "audio/Pehle_Bhi_Main.mp3", 
    image: "images/pehle bhi mai.jpg" },
    
  { title: "Rang Lageya", 
    artist: "16. Mohit Chauhan, Rochak Kohli, Shreya Ghoshal", 
    src: "audio/RangLageya.mp3", 
    image: "images/rang lageya.jpg" },
  
  { title: "Tere Hawaale", 
    artist: "Arijit Singh, Shilpa Rao", 
    src: "audio/TereHawaale.mp3", 
    image: "images/tere hawaale.jpg" },
  
  { title: "Tere Sang Yaara", 
    artist: "Atif Aslam", 
    src: "audio/TereSangYaara.mp3", 
    image: "images/tere sang yaara.jpg" },
  
  { title: "Tu Jo Mila", 
    artist: "KK, Javed Ali, Pritam", 
    src: "audio/TuJoMila.mp3", 
    image: "images/tu jo mila.jpg" },
  
  { title: "Tujhme Rab Dikhta Hai", 
    artist: "20. Roop Kumar Rathod", 
    src: "audio/TujhmeRabDikhtaHaiLofi_Remix(Maddj.in).mp3", 
    image: "images/tujhme rab dikhta hai.jpg" },
   
  { title: "Tum Se Hi", 
    artist: "Mohit Chauhan", 
    src: "audio/TumSeHi.mp3", 
    image: "images/tum se hi.jpg" },
  
  { title: "Voh Dekhanay Mein", 
    artist: "ali zafar", 
    src: "audio/VohDekhnayMein.mp3", 
    image: "images/voh dekhnay me.jpg" },
    
    
];
