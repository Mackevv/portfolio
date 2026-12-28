---
title: "How to build a mini space rover"
date: 2026-12-18
uploads: [
    { filename: "Couplers Drawing", ext: "pdf" }, 
    { filename: "DC Motor Wrapper In Right Drawing", ext: "pdf" }, 
    { filename: "DC Motor Wrapper Out Drawing", ext: "pdf" }, 
    { filename: "Differential Drawing", ext: "pdf" },
    { filename: "Differential Rocker Joint Drawing", ext: "pdf" }, 
    { filename: "Frame Mount Drawing", ext: "pdf" }, 
    { filename: "Rim Drawing", ext: "pdf" }, 
    { filename: "Servo Support Right Front Drawing", ext: "pdf" }, 
    { filename: "Shaft Couplers Drawing", ext: "pdf" }, 
    { filename: "Suspension Delta Right Drawing", ext: "pdf" }, 
    { filename: "Suspension Joint Drawing", ext: "pdf" }, 
    { filename: "Suspension Nabla Right Drawing", ext: "pdf" }, 
    { filename: "Wheel Drawing", ext: "pdf" }
    ]
---

This project is inspired by HowToMechatronics tutorial [DIY Mars Perseverance Rover Replica – Arduino based Project](https://howtomechatronics.com/projects/diy-mars-perseverance-rover-replica-with-arduino/). Check out the previous link to see the full project. As I am starting to take an interest in robotics, I wanted to learn by doing a project related to space. However, the mechanical pieces are not available for free. I decided to take this as a chance to learn how to design the components with a CAD software. In my case, I used Fusion360. The most time consuming part was to get the dimensions of the rover right, as the tutorial did not specified the 2D sketch of the pieces.

## 3D design

For this project, I designed only the functional part of the rover. This is how it looks like every pieces combined :

![Assembled rover](/posts/posts-images/rover01.png)

It still lacks one key component that will be mandatory to develop computer vision algorithms : the camera module. I will design the pieces later and address the computer vision part in a second article.

All the sketches are available for download at the end of the article. Some pieces have a right and left version, but because the rover is symmetric, I uploaded only the right side pieces. The piece named "Servo Support Front Drawing" also has a back version, but it's pipe hole is straight.

The sketches doesn't give all the details for some pieces, because I didn't find how to incorporate conveniently intermediate sketches in the pdf. That's why I'm going to give more information below. Note that every components like the Servo Support or the DC Motor Wrapper can be adapted for the electronics and/or fasteners you own, but I'm sure you already knew that.

