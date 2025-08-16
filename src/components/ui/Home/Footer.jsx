"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { Star, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

const movies = [
  {
    id: 1,
    title: "Coolie",
    genre: "Action/Thriller",
    rating: "7.6/10",
    votes: "113.1K Votes",
    image: "/images/movie1.jpg",
    promoted: true,
  },
  {
    id: 2,
    title: "War 2",
    genre: "Action/Thriller",
    rating: "8.2/10",
    votes: "79.8K Votes",
    image: "/images/movie2.jpg",
  },
  {
    id: 3,
    title: "Mahavatar Narsimha",
    genre: "Action/Animation/Drama",
    rating: "9.6/10",
    votes: "242.5K Votes",
    image: "/images/movie3.jpg",
  },
  {
    id: 4,
    title: "Weapons",
    genre: "Horror/Mystery/Thriller",
    rating: "8.1/10",
    votes: "7.2K Votes",
    image: "/images/movie4.jpg",
  },
  {
    id: 5,
    title: "Saiyaara",
    genre: "Drama/Musical/Romantic",
    rating: "8.1/10",
    votes: "233K Votes",
    image: "/images/movie5.jpg",
  },
];

const MovieSlider = () => {
  return (
    <>
      {/* Footer */}
      <footer className="w-full bg-gray-900 text-gray-300 py-10 mt-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">About Us</h3>
            <p className="text-sm leading-relaxed">
              We bring you the latest and greatest movies with ratings,
              trailers, and reviews. Your go-to place for entertainment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Movies
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Trending
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-white">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-white">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-white">
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} MovieHub. All rights reserved.
        </div>
      </footer>
    </>
  );
};

export default MovieSlider;
