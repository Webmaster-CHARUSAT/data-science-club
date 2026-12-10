const memberContainer = document.querySelector("#memberContainer");
const previousTeamContainer = document.querySelector("#previousTeamContainer");
const almContainer = document.querySelector("#almContainer");

function addTeamMembers(memberList, container) {
  memberList.forEach((mem) => {
    container.innerHTML += `<div class="col-12 col-sm-6 col-lg-3">
    <div
      class="single_advisor_profile wow fadeInUp"
      data-wow-delay="0.5s"
      style="
        visibility: visible;
        animation-delay: 0.5s;
        animation-name: fadeInUp;
      "
    >
      <!-- Profile Picture-->
      <div class="advisor_thumb">
        <img
          class="img-fluid"
          src="${mem.img_path}"
          alt="${mem.name}"
          loading="eager"
        />
        <!-- Social Info-->
        ${
          mem.url
            ? `<div class="social-info">
          <a href="${mem.url}" target="_blank" rel="noopener noreferrer"
            ><i
              class="uil uil-linkedin"
              style="font-size: 1.5rem !important"
            ></i
          ></a>
        </div>`
            : ""
        }
      </div>
      <!-- Team Details-->
      <div class="single_advisor_details_info">
        <h6>${mem.name}</h6>
        <p class="designation">${mem.designation}</p>
      </div>
    </div>
    </div>
    `;
  });
}

function addCurrentTeamMembers(memberList, container) {
  memberList.forEach((mem) => {
    container.insertAdjacentHTML(
      "beforeend",
      `<div class="tc-slide">
        <div class="tc-card">
          <div class="tc-img-wrap">
            <img src="${mem.img_path}" alt="${mem.name}" loading="eager" />
            ${
              mem.url
                ? `<div class="tc-social">
                    <a href="${mem.url}" target="_blank" rel="noopener noreferrer" aria-label="${mem.name} on LinkedIn">
                      <i class="uil uil-linkedin"></i>
                    </a>
                  </div>`
                : ""
            }
          </div>
          <div class="tc-info">
            <h6>${mem.name}</h6>
            <p>${mem.designation}</p>
          </div>
        </div>
      </div>`
    );
  });
}

let teamMembers = [
  {
    name: "Om Italiya",
    img_path: "images/team/2026-2027 team/Om Italiya-24IT029.jpeg",
    designation: "Lead",
  },
  {
    name: "Heer Ghevariya",
    img_path: "images/team/2026-2027 team/Heer_Ghevariya_24IT025.jpeg",
    designation: "Co-Lead",
  },
  {
    name: "Smit Goyani",
    img_path: "images/team/2026-2027 team/Smit Goyani - 24IT026.png",
    designation: "Teaching Lead",
  },
  {
    name: "Abhi Kakadiya",
    img_path: "images/team/2026-2027 team/Abhi-Kakadiya-24IT035.jpg",
    designation: "Technical Team",
  },
  {
    name: "Nishra Gajkandh",
    img_path: "images/team/2026-2027 team/Nishra_Gajkandh-24CE031.jpg",
    designation: "Teaching Team",
  },
  {
    name: "Parikshit Matieda",
    img_path: "images/team/2026-2027 team/Parikshit Matieda-24IT049.jpg",
    designation: "Teaching Team",
  },
  {
    name: "Parth Mavani",
    img_path: "images/team/2026-2027 team/Parth Mavani-24It050.png",
    designation: "Teaching Team",
  },
  {
    name: "Shreeja Vaishnani",
    img_path: "images/team/2026-2027 team/Shreeja Vaishnani-24CE138.png",
    designation: "Teaching Team",
  },
  {
    name: "Krina Parikh",
    img_path: "images/team/2026-2027 team/Krina Parikh.jpeg",
    designation: "Web Developer",
  },
  {
    name: "Rushit Shah",
    img_path: "images/team/2026-2027 team/rushit shah-25ce110.jpg",
    designation: "Web Developer",
  },
  {
    name: "Utsav Babariya",
    img_path: "images/team/2026-2027 team/Utsav_Babariya-24IT003.jpg",
    designation: "Graphic Designer",
  },
  {
    name: "Devansh Parikh",
    img_path: "images/team/2026-2027 team/Devansh Parikh.jpeg",
    designation: "Content Writer",
  },
  {
    name: "Meet Nakarani",
    img_path: "images/team/2026-2027 team/MEET NAKARANI 24IT053.jpg",
    designation: "Publicity Head",
  },
  {
    name: "Priyanshi Gajiwala",
    img_path: "images/team/2026-2027 team/Priyanshi Gajiwala.jpeg",
    designation: "Team Member",
  },
];

let previousTeamMembers = [
  {
    name: "Rinkal Mav",
    url: "https://www.linkedin.com/in/rinkal-mav/",
    img_path: "images/team/Previous team/rinkl.png",
    designation: "Lead",
  },
  {
    name: "Vaidehi Ghodasara",
    url: "https://www.linkedin.com/in/vaidehi-ghodasara-940aab263/",
    img_path: "images/team/Previous team/vaidehi.png",
    designation: "Co-Lead",
  },
  {
    name: "Kshitiz Pandya",
    url: "https://www.linkedin.com/in/kshitiz-pandya/",
    img_path: "images/team/Previous team/kshitij.png",
    designation: "Tech-Lead",
  },
  {
    name: "Samarth Chauhan",
    url: "https://www.linkedin.com/in/samarth-chauhan-a4666a257/",
    img_path: "images/team/Previous team/samarth.png",
    designation: "Technical Team",
  },
  {
    name: "Anmol Chauhan",
    url: "https://www.linkedin.com/in/anmol-chauhan-1a2b2b233/",
    img_path: "images/team/Previous team/anmol.png",
    designation: "Technical Team",
  },
  {
    name: "Kirtan Matalia",
    url: "https://www.linkedin.com/in/kirtan-matalia/",
    img_path: "images/team/Previous team/Kirtan.png",
    designation: "Technical Team",
  },
  {
    name: "Sneh Shah",
    url: "https://www.linkedin.com/in/sneh-shah-4a534525a/",
    img_path: "images/team/Previous team/sneh.png",
    designation: "Web Developer",
  },
  {
    name: "Parshwa Salot",
    url: "https://www.linkedin.com/in/parshwasalot/",
    img_path: "images/team/Previous team/parshwa.png",
    designation: "Graphic Designer",
  },
  {
    name: "Jiya Thakkar",
    url: "https://www.linkedin.com/in/jiya-thakkar-8b3946253/",
    img_path: "images/team/Previous team/jiya.png",
    designation: "Content Writer",
  },
];

let almMembers = [
  {
    name: "Zeel Amrutiya",
    url: "https://www.linkedin.com/in/zeel-amrutiya-5a03b0203/",
    img_path: "images/team/Previous team/lead-1.png",
    designation: "Founder",
  },
  {
    name: "Aayush Ghadiya",
    url: "https://www.linkedin.com/in/ayush-ghadiya-8982581a9/",
    img_path: "images/team/Previous team/co-lead-1.png",
    designation: "Co-Founder",
  },
  {
    name: "Megha Goriya",
    url: "https://www.linkedin.com/in/megha-goriya-067/",
    img_path: "images/team/Previous team/co-lead-2.png",
    designation: "Co-Founder",
  },
  {
    name: "Jhanvi Shah",
    url: "https://www.linkedin.com/in/jhanvi-shah-99b98b165/",
    img_path: "images/team/Previous team/Jhanvi.png",
    designation: "ML Team",
  },
  {
    name: "Nishit Patel",
    url: "https://www.linkedin.com/in/nishit-patel03/?originalSubdomain=in",
    img_path: "images/team/Previous team/web-dev-2.png",
    designation: "Web Developer",
  },
  {
    name: "Shrey Makwana",
    url: "https://www.linkedin.com/in/shreymakwana4273/",
    img_path: "images/team/Previous team/web-dev-3.png",
    designation: "Web Developer",
  },
  {
    name: "Vitan Tarpara",
    url: "https://www.linkedin.com/in/vitantarpara19/",
    img_path: "images/team/Previous team/web-dev-1.png",
    designation: "Web Developer",
  },
  {
    name: "Omshree Butani",
    url: "https://www.linkedin.com/in/omshree-butani-51043320a/",
    img_path: "images/team/Previous team/content-writer 1.png",
    designation: "Content Writer",
  },
  {
    name: "Shrey Navadiya",
    url: "https://www.linkedin.com/in/shrey-n-34085ba9/",
    img_path: "images/team/Previous team/graphic.png",
    designation: "Graphic Designer",
  },
  {
    name: "Malav Champaneria",
    url: "https://www.linkedin.com/in/malav-champaneria-3152b41b6/",
    img_path: "images/team/Previous team/member1.jpg",
    designation: "Member",
  },
  {
    name: "Jiten Bhalavat",
    url: "https://www.linkedin.com/in/jiten-bhalavat-812603209/",
    img_path: "images/team/Previous team/member2.jpg",
    designation: "Member",
  },
];

addCurrentTeamMembers(teamMembers, memberContainer);
addTeamMembers(previousTeamMembers, previousTeamContainer);
addTeamMembers(almMembers, almContainer);
