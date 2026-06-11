import React from "react";
import Card from "./Components/card";
import "./Card.css";

function App() {
  const jobOpenings = [
    {
      brandLogo:
        "https://th.bing.com/th/id/OIP.aoNGSVIqKHtM-NWf3QrvdwHaHa?w=168&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
      company: "Google",
      datePosted: "3 days ago",
      post: "Senior UI/UX Designer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$120/hr",
      location: "Bangalore, India",
    },
    {
      brandLogo:
        "data:image/webp;base64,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",
      company: "Amazon",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$95/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "data:image/webp;base64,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",
      company: "Meta",
      datePosted: "1 week ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$130/hr",
      location: "Hyderabad, India",
    },
    {
      brandLogo:
        "https://th.bing.com/th/id/OIP.955iUJ0gRGJN5c7wIKVU4gHaEK?w=375&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
      company: "Apple",
      datePosted: "2 weeks ago",
      post: "Product Designer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$150/hr",
      location: "California, USA",
    },
    {
      brandLogo:
        "https://th.bing.com/th/id/OIP.Of2MrfKXGN1chuR1adiytQHaHa?w=161&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
      company: "Netflix",
      datePosted: "4 days ago",
      post: "UI Engineer",
      tag1: "Contract",
      tag2: "Mid Level",
      pay: "$110/hr",
      location: "Remote",
    },
    {
      brandLogo:
        "data:image/webp;base64,UklGRj4CAABXRUJQVlA4IDICAADQFACdASqoALQAPp1OokylpKMiJdNYELATiWVu8SAVo5gEp8TEIOdtUAHqT8Wv1mf7X+t3uA3jf0FP2M64TImHMAXoKJ/uH1QUT/cPqfgeSOzoSvaSwqFtoTn4yrnbjL4vm2vYO9SAFL3odQk0FjGEaj4UBx61+9n2q9yq2G2Rs+0ujj0jAkJxMT0eULdOLKFNuCigzfAzS8x9aLT7XLS0Wn2uWlotPtctLRafa4oAAP79r8AC082cu3t/iNZzgcluIlicVa7N1xxdLr5Wfh13xBMyGMqUJpdc5HZgvz4P2jA1jq2D8yKyOPupDaOmScJE7HiPp3XpAyV9r5yMFcZ/uKm+kEAWRwWUN9pmdPHdPoC9j75Tzn7EnCs7WPatVFDJCosRuHliFufQtr5/0Hbp6ZJK+9eKYVXjySOTseBTLnGY3RaHgm1vFKbo2rkAtN5uacSomhTblEiLZtlRW3hE7Om7NLnXFHhvnZs1zmsq5d8/37TLmO9vcamvGLymkNnaag64giG9KChjumI+v81E30wYccnJHuDh1l4gw6R/8VFHyVQ3xGdKfRKJUnUr8+W7PUmDQLjK+cOAJ9vgBvwrb7+/kCCRbwKJ3rPUHi7BXeg/cyA5K2LkBF1yGMOhm6b2fba6aZeEliWQ7mVDnpVppF4G2rwA/RRGwMOT7XAayoAPyH/iUfR2a6ZfuEeYb6nX5xHN1EunPDVU/FT8Th+2oekuUsORL2yCte23QAAAAAAA",
      company: "Microsoft",
      datePosted: "6 days ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$85/hr",
      location: "Noida, India",
    },
    {
      brandLogo:
        "https://th.bing.com/th/id/OIP.s2qnKGj8R9kTsbv6IANlEgHaIe?w=154&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
      company: "Adobe",
      datePosted: "10 days ago",
      post: "UX Researcher",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$125/hr",
      location: "Delhi, India",
    },
    {
      brandLogo:
        "data:image/webp;base64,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",
      company: "Tesla",
      datePosted: "2 days ago",
      post: "UI Developer",
      tag1: "Internship",
      tag2: "Junior Level",
      pay: "$60/hr",
      location: "Austin, USA",
    },
    {
      brandLogo:
        "https://th.bing.com/th/id/OIP.bgDyzYU6YmAdgtumNeNowAHaCw?w=276&h=130&c=7&r=0&o=7&pid=1.7&rm=3",
      company: "Uber",
      datePosted: "1 week ago",
      post: "Product Designer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$105/hr",
      location: "Bangalore, India",
    },
    {
      brandLogo:
        "https://th.bing.com/th/id/OIP.2X1z9ec9_oX1zOZVhCnrtQHaFj?w=240&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
      company: "Airbnb",
      datePosted: "8 days ago",
      post: "Frontend Engineer",
      tag1: "Remote",
      tag2: "Senior Level",
      pay: "$115/hr",
      location: "Remote",
    },
  ];
  return (
    <div className="parent">
      {jobOpenings.map(function (elem, idx) {
        return (
          <div key={idx}>
            <Card
              company={elem.company}
              location={elem.location}
              datePosted={elem.datePosted}
              post={elem.post}
              tag1={elem.tag1}
              tag2={elem.tag2}
              pay={elem.pay}
              brandLogo={elem.brandLogo}   
            />
          </div>
        );
      })}
    </div>
  );
}

export default App;
