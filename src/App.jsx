import React, { useEffect, useState } from "react";

import {
  Home,
  MapPin,
  Images,
  Info,
  Phone,
  Send,
  MessageCircle,
  Clock,
  Users,
  UserRound,
  CalendarDays,
  X,
  Star,
  CheckCircle,
  Mail,
} from "lucide-react";

import "./App.css";
import "./Funfly-style.css";

// Deployed FunFly Holidays backend
const API_BASE_URL = "https://funfly-website.onrender.com";

const saveEnquiryToDatabase = async (enquiryData) => {
  const response = await fetch(`${API_BASE_URL}/api/enquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(enquiryData),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      result.message || "Unable to submit your enquiry. Please try again."
    );
  }

  return result;
};

// =====================================
// SAMPLE PACKAGE PRICES - PER PERSON
// =====================================

const samplePackagePrices = {
  "Cochin – Munnar": 6999,
  "Cochin – Vagamon": 6499,
  "Cochin – Marayoor": 5999,
  "Cochin – Wonderla": 7499,
  "Cochin – Alappuzha": 7999,
  "Cochin – Varkala": 6999,
  "Cochin – Wayanad": 7499,
  "Marayoor – Munnar": 6299,
  "Varkala – Munnar": 7299,
  "Varkala – Vagamon": 6799,
  "Bangalore – Mysore": 5999,
  "Bangalore – Coorg": 7499,
  "Bangalore – Chikmagalore": 6999,
  "Mysore – Coorg": 6499,
  "Mysore – Chikmagalore": 6799,
  "Coorg – Chikmagalore": 7999,
  Ooty: 5999,
  Kodaikanal: 6499,
  Rameswaram: 4999,
  Madurai: 4499,
  Mahabalipuram: 5499,
  Kanyakumari: 5799,
};

// =====================================
// TOUR PACKAGE DATA - 22 PACKAGES
// =====================================

const packages = [
  // KERALA - 10
  {
    name: "Cochin – Munnar",
    category: "Kerala",
    days: "2D | 1N",
    tag: "Popular",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800",
  },
  {
    name: "Cochin – Vagamon",
    category: "Kerala",
    days: "2D | 1N",
    tag: "Scenic",
    image:
      "https://images.unsplash.com/photo-1511497584788-876760111969?w=800",
  },
  {
    name: "Cochin – Marayoor",
    category: "Kerala",
    days: "2D | 1N",
    tag: "Nature",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800",
  },
  {
    name: "Cochin – Wonderla",
    category: "Kerala",
    days: "2D | 1N",
    tag: "Adventure",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800",
  },
  {
    name: "Cochin – Alappuzha",
    category: "Kerala",
    days: "2D | 1N",
    tag: "Backwaters",
    image:
      "https://images.unsplash.com/photo-1511497584788-876760111969?w=800",
  },
  {
    name: "Cochin – Varkala",
    category: "Kerala",
    days: "2D | 1N",
    tag: "Beach",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },
  {
    name: "Cochin – Wayanad",
    category: "Kerala",
    days: "2D | 1N",
    tag: "Wildlife",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=800",
  },
  {
    name: "Marayoor – Munnar",
    category: "Kerala",
    days: "2D | 1N",
    tag: "Heritage",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
  },
  {
    name: "Varkala – Munnar",
    category: "Kerala",
    days: "2D | 1N",
    tag: "Explore",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800",
  },
  {
    name: "Varkala – Vagamon",
    category: "Kerala",
    days: "2D | 1N",
    tag: "Relax",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800",
  },

  // KARNATAKA - 6
  {
    name: "Bangalore – Mysore",
    category: "Karnataka",
    days: "2D | 1N",
    tag: "Royal",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=800",
  },
  {
    name: "Bangalore – Coorg",
    category: "Karnataka",
    days: "2D | 1N",
    tag: "Coffee Trail",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800",
  },
  {
    name: "Bangalore – Chikmagalore",
    category: "Karnataka",
    days: "2D | 1N",
    tag: "Hills",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800",
  },
  {
    name: "Mysore – Coorg",
    category: "Karnataka",
    days: "2D | 1N",
    tag: "Heritage",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
  },
  {
    name: "Mysore – Chikmagalore",
    category: "Karnataka",
    days: "2D | 1N",
    tag: "Nature",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=800",
  },
  {
    name: "Coorg – Chikmagalore",
    category: "Karnataka",
    days: "2D | 1N",
    tag: "Combo",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800",
  },

  // TAMIL NADU - 6
  {
    name: "Ooty",
    category: "Tamil Nadu",
    days: "2D | 1N",
    tag: "Popular",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
  },
  {
    name: "Kodaikanal",
    category: "Tamil Nadu",
    days: "2D | 1N",
    tag: "Scenic",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800",
  },
  {
    name: "Rameswaram",
    category: "Tamil Nadu",
    days: "2D | 1N",
    tag: "Spiritual",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=800",
  },
  {
    name: "Madurai",
    category: "Tamil Nadu",
    days: "2D | 1N",
    tag: "Heritage",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    name: "Mahabalipuram",
    category: "Tamil Nadu",
    days: "2D | 1N",
    tag: "Historical",
    image:
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800",
  },
  {
    name: "Kanyakumari",
    category: "Tamil Nadu",
    days: "2D | 1N",
    tag: "Ocean Trip",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },
];

// =====================================
// GALLERY PHOTOS
// =====================================

const galleryPhotos = [
  "photo-1500530855697-b586d89ba3ee",
  "photo-1470770841072-f978cf4d019e",
  "photo-1501785888041-af3ef285b470",
  "photo-1511497584788-876760111969",
  "photo-1448375240586-882707db888b",
  "photo-1472396961693-142e6e269027",
];

// =====================================
// MAIN APP
// =====================================

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const [showEnquiry, setShowEnquiry] = useState(false);
  const [showQuotation, setShowQuotation] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewPackage, setReviewPackage] = useState("");
  const [approvedReviews, setApprovedReviews] = useState([]);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [showPhotoGallery, setShowPhotoGallery] = useState(false);

  // Admin login and dashboard
  const [showAdmin, setShowAdmin] = useState(false);
  const [adminToken, setAdminToken] = useState(
    () => localStorage.getItem("funflyAdminToken") || ""
  );
  const [adminLogin, setAdminLogin] = useState({ email: "", password: "" });
  const [adminError, setAdminError] = useState("");
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminEnquiries, setAdminEnquiries] = useState([]);

  const [adminReviews, setAdminReviews] = useState([]);
  const [reviewError, setReviewError] = useState("");
  const [reviewMessage, setReviewMessage] = useState("");

  const [activeAdminTab, setActiveAdminTab] = useState("dashboard");
  const [galleryItems, setGalleryItems] = useState([]);
  const [galleryFile, setGalleryFile] = useState(null);
  const [galleryTitle, setGalleryTitle] = useState("");
  const [galleryCategory, setGalleryCategory] = useState("South India Tours");
  const [galleryBusy, setGalleryBusy] = useState(false);
  const [galleryMessage, setGalleryMessage] = useState("");
  const [galleryError, setGalleryError] = useState("");
  const [tourPackages, setTourPackages] = useState(packages);
  const [adminPackages, setAdminPackages] = useState([]);
  const [packageForm, setPackageForm] = useState({ name: "", category: "Kerala", days: "2D | 1N", tag: "Popular", image: "", price: "", isActive: true });
  const [editingPackageId, setEditingPackageId] = useState("");
  const [packageBusy, setPackageBusy] = useState(false);
  const [packageMessage, setPackageMessage] = useState("");
  const [packageError, setPackageError] = useState("");

  const [selectedPackage, setSelectedPackage] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    date: "",
    persons: 2,
    destination: "",
    message: "",
  });

  const [quotationData, setQuotationData] = useState({
    name: "",
    mobile: "",
    date: "",
    persons: 2,
  });

  // =====================================
  // ADMIN LOGIN + ENQUIRY DASHBOARD
  // =====================================

  
const loadAdminEnquiries = async (token = adminToken) => {
  setAdminLoading(true);
  setAdminError("");

  try {
    const savedToken = token || localStorage.getItem("funflyAdminToken");

    if (!savedToken) {
      throw new Error("Admin session expired. Please login again.");
    }

    const response = await fetch(`${API_BASE_URL}/api/enquiries`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${savedToken}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("funflyAdminToken");
        setAdminToken("");
        setAdminEnquiries([]);
      }

      throw new Error(data.message || "Unable to load enquiries.");
    }

    setAdminEnquiries(Array.isArray(data) ? data : []);

  } catch (error) {
    setAdminError(error.message || "Unable to connect to server.");
  } finally {
    setAdminLoading(false);
  }
};


const loadAdminReviews = async () => {
  setReviewLoading(true);
  setReviewError("");
  setReviewMessage("");

  try {
    const response = await fetch(`${API_BASE_URL}/api/reviews`, {
      headers: {
        Authorization: `Bearer ${adminToken}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to load reviews");
    }

    setAdminReviews(Array.isArray(data) ? data : []);
  } catch (error) {
    setReviewError(error.message || "Unable to load reviews");
  } finally {
    setReviewLoading(false);
  }
};

  const openAdmin = () => {
    setShowAdmin(true);
    setShowEnquiry(false);
    setShowQuotation(false);
    setShowPhotoGallery(false);
    setActiveAdminTab("dashboard");
    setMenuOpen(false);
    window.scrollTo(0, 0);
    const savedToken = localStorage.getItem("funflyAdminToken");
    if (savedToken) {
      setAdminToken(savedToken);
      loadAdminEnquiries(savedToken);
    }
  };

  const handleAdminLogin = async (e) => {
  e.preventDefault();
  setAdminLoading(true);
  setAdminError("");

  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(adminLogin),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) throw new Error(data.message || "Login failed.");
    if (!data.token) throw new Error("Login token was not received.");

    localStorage.setItem("funflyAdminToken", data.token);
    setAdminToken(data.token);
    setActiveAdminTab("dashboard");

    await loadAdminEnquiries(data.token);
  } catch (error) {
    setAdminError(error.message || "Login failed. Please try again.");
  } finally {
    setAdminLoading(false);
  }
};

  const logoutAdmin = () => {
    localStorage.removeItem("funflyAdminToken");
    setAdminToken("");
    setAdminLogin({ email: "", password: "" });
    setAdminEnquiries([]);
    setAdminError("");
  };

  const updateAdminEnquiryStatus = async (id, status) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/enquiries/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || "Status update failed.");
      setAdminEnquiries((items) =>
        items.map((item) => item._id === id ? { ...item, status } : item)
      );
    } catch (error) {
      setAdminError(error.message || "Unable to update enquiry.");
    }
  };

const updateAdminReviewStatus = async (id, status) => {
  try {
    setReviewError("");
    setReviewMessage("");

    const response = await fetch(
      `${API_BASE_URL}/api/reviews/${id}/status`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status }),
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.message || "Review status update failed.");
    }

    setAdminReviews((items) =>
      items.map((item) =>
        item._id === id ? { ...item, status } : item
      )
    );

    setReviewMessage(`Review ${status.toLowerCase()} successfully!`);
  } catch (error) {
    setReviewError(error.message || "Unable to update review.");
  }
};

const deleteAdminReview = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this review?"
  );

  if (!confirmed) return;

  try {
    setReviewError("");
    setReviewMessage("");

    const response = await fetch(
      `${API_BASE_URL}/api/reviews/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete review.");
    }

    setAdminReviews((items) =>
      items.filter((item) => item._id !== id)
    );

    setReviewMessage("Review deleted successfully!");
  } catch (error) {
    setReviewError(error.message || "Unable to delete review.");
  }
};

const submitCustomerReview = async (e) => {
  e.preventDefault();

  if (!reviewName.trim() || !reviewComment.trim()) {
    alert("Please fill all required fields.");
    return;
  }

  try {
    setReviewLoading(true);

    const response = await fetch(`${API_BASE_URL}/api/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        customerName: reviewName,
        rating: Number(reviewRating),
        comment: reviewComment,
        packageName: reviewPackage || "General Experience",
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to submit review");
    }

    alert("Thank you! Your review is submitted and waiting for approval.");

    setReviewName("");
    setReviewRating(5);
    setReviewComment("");
    setReviewPackage("");
    setShowReviewForm(false);
  } catch (error) {
    alert(error.message || "Something went wrong!");
  } finally {
    setReviewLoading(false);
  }
};

const loadApprovedReviews = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/reviews/approved`);

    if (!response.ok) {
      throw new Error("Failed to load reviews");
    }

    const data = await response.json();
    setApprovedReviews(data);
  } catch (error) {
    console.error("Reviews loading error:", error);
  }
};

const deleteAdminEnquiry = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this enquiry? This action cannot be undone."
  );

  if (!confirmed) return;

  try {
    const response = await fetch(
  `${API_BASE_URL}/api/enquiries/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${adminToken}`,
      },
    }
  );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete enquiry");
    }

    setAdminEnquiries((previous) =>
      previous.filter((item) => item._id !== id)
    );

    alert("Enquiry deleted successfully!");
  } catch (error) {
    alert(error.message || "Something went wrong!");
  }
};


  // =====================================
  // GALLERY MANAGEMENT
  // =====================================

  const loadGalleryItems = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/gallery`);
      const data = await response.json().catch(() => []);
      if (!response.ok) throw new Error(data.message || "Unable to load gallery photos.");
      setGalleryItems(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Gallery loading failed:", error);
    }
  };

  useEffect(() => {
    loadGalleryItems();
    loadPublicPackages();
  }, []);
  useEffect(() => {
  loadApprovedReviews();
}, []);
  const loadPublicPackages = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/packages`);
      const data = await response.json().catch(() => []);
      if (!response.ok) throw new Error(data.message || "Unable to load packages.");
      if (Array.isArray(data)) setTourPackages(data);
    } catch (error) {
      console.error("Package loading failed:", error);
    }
  };

  const loadAdminPackages = async () => {
    setPackageBusy(true);
    setPackageError("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/packages/manage`, { headers: { Authorization: `Bearer ${adminToken}` } });
      const data = await response.json().catch(() => []);
      if (!response.ok) throw new Error(data.message || "Unable to load packages.");
      setAdminPackages(Array.isArray(data) ? data : []);
    } catch (error) {
      setPackageError(error.message || "Unable to load packages.");
    } finally {
      setPackageBusy(false);
    }
  };

  const savePackage = async (e) => {
    e.preventDefault();
    setPackageBusy(true); setPackageError(""); setPackageMessage("");
    try {
      const url = editingPackageId ? `${API_BASE_URL}/api/packages/${editingPackageId}` : `${API_BASE_URL}/api/packages`;
      const response = await fetch(url, { method: editingPackageId ? "PUT" : "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${adminToken}` }, body: JSON.stringify({ ...packageForm, price: Number(packageForm.price) }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || "Unable to save package.");
      setPackageMessage(editingPackageId ? "Package updated successfully." : "New package added successfully.");
      setPackageForm({ name: "", category: "Kerala", days: "2D | 1N", tag: "Popular", image: "", price: "", isActive: true });
      setEditingPackageId("");
      await loadAdminPackages(); await loadPublicPackages();
    } catch (error) { setPackageError(error.message || "Unable to save package."); }
    finally { setPackageBusy(false); }
  };

  const startEditPackage = (item) => {
    setEditingPackageId(item._id);
    setPackageForm({ name: item.name, category: item.category, days: item.days, tag: item.tag || "Popular", image: item.image, price: String(item.price), isActive: item.isActive !== false });
    setPackageMessage(""); setPackageError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteTourPackage = async (item) => {
    if (!window.confirm(`Delete package “${item.name}”?`)) return;
    setPackageBusy(true); setPackageError(""); setPackageMessage("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/packages/${item._id}`, { method: "DELETE", headers: { Authorization: `Bearer ${adminToken}` } });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || "Unable to delete package.");
      setPackageMessage("Package deleted successfully.");
      await loadAdminPackages(); await loadPublicPackages();
      if (selectedPackage?._id === item._id) setSelectedPackage(null);
    } catch (error) { setPackageError(error.message || "Unable to delete package."); }
    finally { setPackageBusy(false); }
  };

  const togglePackageVisibility = async (item) => {
    setPackageBusy(true); setPackageError(""); setPackageMessage("");
    try {
      const payload = { name: item.name, category: item.category, days: item.days, tag: item.tag || "Popular", image: item.image, price: item.price, isActive: !item.isActive };
      const response = await fetch(`${API_BASE_URL}/api/packages/${item._id}`, { method: "PUT", headers: { "Content-Type": "application/json", Authorization: `Bearer ${adminToken}` }, body: JSON.stringify(payload) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || "Unable to update visibility.");
      setPackageMessage(payload.isActive ? "Package is now visible on the website." : "Package hidden from the website.");
      await loadAdminPackages(); await loadPublicPackages();
    } catch (error) { setPackageError(error.message || "Unable to update visibility."); }
    finally { setPackageBusy(false); }
  };

  const uploadGalleryPhoto = async (e) => {
    e.preventDefault();
    if (!galleryFile) {
      setGalleryError("Please choose a photo from your device.");
      return;
    }
    setGalleryBusy(true);
    setGalleryError("");
    setGalleryMessage("");
    try {
      const formData = new FormData();
      formData.append("image", galleryFile);
      formData.append("title", galleryTitle.trim());
      formData.append("category", galleryCategory);
      const response = await fetch(`${API_BASE_URL}/api/gallery`, {
        method: "POST",
        headers: { Authorization: `Bearer ${adminToken}` },
        body: formData,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || "Photo upload failed.");
      setGalleryItems((items) => [data.photo, ...items]);
      setGalleryFile(null);
      setGalleryTitle("");
      e.target.reset();
      setGalleryMessage("Photo uploaded successfully and added to your website gallery!");
    } catch (error) {
      setGalleryError(error.message || "Unable to upload photo.");
    } finally {
      setGalleryBusy(false);
    }
  };

  const deleteGalleryPhoto = async (photo) => {
    if (!window.confirm(`Delete “${photo.title || "this photo"}” from the website gallery?`)) return;
    setGalleryBusy(true);
    setGalleryError("");
    setGalleryMessage("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/gallery/${photo._id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || "Photo delete failed.");
      setGalleryItems((items) => items.filter((item) => item._id !== photo._id));
      setGalleryMessage("Photo deleted from the website gallery.");
    } catch (error) {
      setGalleryError(error.message || "Unable to delete photo.");
    } finally {
      setGalleryBusy(false);
    }
  };

  // =====================================
  // PACKAGE FILTER
  // =====================================

  const filteredPackages =
    activeCategory === "All"
      ? tourPackages
      : tourPackages.filter(
          (item) => item.category === activeCategory
        );

  const visiblePackages = showAll
    ? filteredPackages
    : filteredPackages.slice(0, 8);

  // =====================================
  // PACKAGE ENQUIRE - POPUP
  // =====================================

  const openEnquiry = (item = null) => {
    setSelectedPackage(item);
    setShowEnquiry(true);
    setShowQuotation(false);
    setMenuOpen(false);
  };

  // =====================================
  // AUTO QUOTATION GENERATOR
  // =====================================

  const openQuotation = () => {
    setSelectedPackage(null);

    setQuotationData({
      name: "",
      mobile: "",
      date: "",
      persons: 2,
    });

    setShowEnquiry(false);
    setShowQuotation(true);
    setMenuOpen(false);

    window.scrollTo(0, 0);
  };

  // =====================================
  // QUOTATION PACKAGE SELECTION
  // =====================================

  const handleQuotationPackageChange = (e) => {
    const selectedName = e.target.value;

    const selected = tourPackages.find(
      (item) => item.name === selectedName
    );

    setSelectedPackage(selected || null);
  };

  // =====================================
  // CLOSE GENERAL ENQUIRY
  // =====================================

  const closeEnquiry = () => {
    setShowEnquiry(false);
    setSelectedPackage(null);
  };

  // =====================================
  // CLOSE QUOTATION PAGE
  // =====================================

  const closeQuotation = () => {
    setShowQuotation(false);
    setSelectedPackage(null);
    window.scrollTo(0, 0);
  };

  // =====================================
  // GENERAL ENQUIRY INPUT CHANGE
  // =====================================

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // =====================================
  // SAVE ENQUIRY TO MONGODB + OPEN WHATSAPP
  // =====================================

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();

    // Open a blank tab immediately so the browser does not block WhatsApp
    // after the asynchronous database request finishes.
    const whatsappWindow = window.open("", "_blank");

    const enquiryPayload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.mobile.trim(),
      destination:
        selectedPackage?.category ||
        formData.destination ||
        "General Enquiry",
      packageName: selectedPackage?.name || "",
      travelDate: formData.date || "",
      travelers: Number(formData.persons) || 1,
      message: formData.message.trim(),
    };

    const whatsappMessage = `
FUNFLY HOLIDAYS - NEW ENQUIRY

Package: ${selectedPackage?.name || "General Enquiry"}
Destination: ${enquiryPayload.destination}

Name: ${formData.name}
Mobile: ${formData.mobile}
Email: ${formData.email || "Not provided"}
Travel Date: ${formData.date || "Not specified"}
Persons: ${enquiryPayload.travelers}

Special Requirements:
${formData.message || "Not specified"}

Thank you!
    `;

    try {
      await saveEnquiryToDatabase(enquiryPayload);

      const whatsappURL =
        `https://wa.me/917810065579?text=${encodeURIComponent(whatsappMessage)}`;

      if (whatsappWindow) {
        whatsappWindow.location.href = whatsappURL;
      } else {
        window.location.href = whatsappURL;
      }

      alert("Your enquiry was saved successfully! WhatsApp is opening now.");

      setShowEnquiry(false);
      setSelectedPackage(null);

      setFormData({
        name: "",
        mobile: "",
        email: "",
        date: "",
        persons: 2,
        destination: "",
        message: "",
      });
    } catch (error) {
      if (whatsappWindow) whatsappWindow.close();

      console.error("Enquiry submission failed:", error);

      alert(
        error.message ||
          "Enquiry could not be submitted. Please try again."
      );
    }
  };

  // =====================================
  // DIRECT WHATSAPP
  // =====================================

  const openWhatsApp = () => {
    const message = selectedPackage
      ? `Hi FunFly Holidays! I am interested in ${selectedPackage.name}. Please share the quotation.`
      : "Hi FunFly Holidays! I am interested in your tour packages. Please contact me.";

    window.open(
      `https://wa.me/917810065579?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  // =====================================
  // QUOTATION INPUT CHANGE
  // =====================================

  const updateQuotation = (e) => {
    const { name, value } = e.target;

    setQuotationData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // =====================================
  // QUOTATION PRICE CALCULATION
  // =====================================

  const packagePrice = selectedPackage
    ? Number(tourPackages.find(item => item.name === selectedPackage.name)?.price ?? selectedPackage.price ?? samplePackagePrices[selectedPackage.name] ?? 5999)
    : 0;

  const quotationPersons = Math.max(
    1,
    Math.min(100, Number(quotationData.persons) || 1)
  );

  const totalAmount = packagePrice * quotationPersons;

  // =====================================
  // SHARE QUOTATION THROUGH WHATSAPP
  // =====================================

  const shareQuotation = async () => {
    if (!selectedPackage) {
      alert("Please select a tour package.");
      return;
    }

    if (
      !quotationData.name.trim() ||
      !quotationData.mobile.trim() ||
      !quotationData.date
    ) {
      alert("Please fill in all customer details.");
      return;
    }

    const whatsappWindow = window.open("", "_blank");

    const quotationMessage = `
FUNFLY HOLIDAYS - QUOTATION

Package: ${selectedPackage.name}
Category: ${selectedPackage.category}
Duration: ${selectedPackage.days}

Customer Name: ${quotationData.name}
Mobile: ${quotationData.mobile}
Travel Date: ${quotationData.date}
Persons: ${quotationPersons}

Price Per Person: ₹${packagePrice.toLocaleString("en-IN")}
Total Amount: ₹${totalAmount.toLocaleString("en-IN")}

Thank you for choosing FunFly Holidays!
Your journey, our responsibility.
    `;

    try {
      await saveEnquiryToDatabase({
        name: quotationData.name.trim(),
        phone: quotationData.mobile.trim(),
        destination: selectedPackage.category,
        packageName: selectedPackage.name,
        travelDate: quotationData.date,
        travelers: quotationPersons,
        message:
          `Quotation request. Duration: ${selectedPackage.days}. ` +
          `Price per person: ₹${packagePrice}. Total: ₹${totalAmount}.`,
      });

      const whatsappURL =
        `https://wa.me/917810065579?text=${encodeURIComponent(quotationMessage)}`;

      if (whatsappWindow) {
        whatsappWindow.location.href = whatsappURL;
      } else {
        window.location.href = whatsappURL;
      }

      alert("Quotation enquiry saved successfully! WhatsApp is opening now.");
    } catch (error) {
      if (whatsappWindow) whatsappWindow.close();

      console.error("Quotation submission failed:", error);

      alert(
        error.message ||
          "Quotation could not be submitted. Please try again."
      );
    }
  };

  // =====================================
  // ADMIN PAGE
  // =====================================
  // ADMIN DASHBOARD ANALYTICS
  const totalEnquiries = adminEnquiries.length;

  const pendingEnquiries = adminEnquiries.filter(
    item => (item.status || "Pending") === "Pending"
  ).length;

  const contactedEnquiries = adminEnquiries.filter(
    item => item.status === "Contacted"
  ).length;

  const completedEnquiries = adminEnquiries.filter(
    item => item.status === "Completed"
  ).length;

  const totalTravellers = adminEnquiries.reduce(
    (sum, item) => sum + (Number(item.travelers) || 1),
    0
  );

  const monthlyEnquiries = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - (5 - index));

    const key = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}`;

    const label = date.toLocaleDateString("en-IN", {
      month: "short",
    });

    const count = adminEnquiries.filter(item => {
      if (!item.createdAt) return false;

      const created = new Date(item.createdAt);

      return (
        `${created.getFullYear()}-${String(
          created.getMonth() + 1
        ).padStart(2, "0")}` === key
      );
    }).length;

    return { label, count };
  });

  const maxMonthlyEnquiries = Math.max(
    1,
    ...monthlyEnquiries.map(item => item.count)
  );

  const destinationCounts = adminEnquiries.reduce((acc, item) => {
    const destination = (
      item.packageName || item.destination || ""
    ).trim();

    if (destination) {
      acc[destination] = (acc[destination] || 0) + 1;
    }

    return acc;
  }, {});

  const popularDestinations = Object.entries(destinationCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const recentEnquiries = adminEnquiries.slice(0, 5);
  
  if (showAdmin) {
    return (
      <div className="funfly-admin-page">
        <div className="funfly-admin-topbar">
          <div>
            <span>FUNFLY HOLIDAYS</span>
            <h1>Admin {adminToken ? "Dashboard" : "Login"}</h1>
          </div>
          <button type="button" onClick={() => { setShowAdmin(false); window.scrollTo(0, 0); }}>
            ← Back to Website
          </button>
        </div>

        {!adminToken ? (
          <form className="funfly-admin-login" onSubmit={handleAdminLogin}>
            <div className="admin-login-icon">✈</div>
            <p className="admin-eyebrow">WELCOME BACK</p>
            <h2>Admin Login</h2>
            <p>Sign in to manage customer enquiries.</p>
            <div className="admin-login-features">
              <div><span>✓</span><p><strong>View enquiries</strong><small>See customer details and travel requests in one place.</small></p></div>
              <div><span>✓</span><p><strong>Track follow-ups</strong><small>Update each enquiry as Pending, Contacted or Completed.</small></p></div>
              <div><span>✓</span><p><strong>Stay organised</strong><small>Check the total enquiries and refresh the latest requests.</small></p></div>
            </div>
            <label htmlFor="admin-email">Email Address</label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              placeholder="Enter admin email"
              value={adminLogin.email}
              onChange={(e) => setAdminLogin((v) => ({ ...v, email: e.target.value }))}
              required
            />
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter password"
              value={adminLogin.password}
              onChange={(e) => setAdminLogin((v) => ({ ...v, password: e.target.value }))}
              required
            />
            {adminError && <div className="admin-error">{adminError}</div>}
            <button type="submit" disabled={adminLoading}>
              {adminLoading ? "Signing in..." : "Login to Dashboard"}
            </button>
          </form>
        ) : (
          <div className="funfly-admin-content">
            <div className="admin-welcome-row">
              <div>
                <p className="admin-eyebrow">WELCOME TO YOUR CONTROL PANEL</p>
                <h2>Manage FunFly Holidays</h2>
                <p>Manage customer enquiries and website gallery photos from one place.</p>
              </div>
              <div className="admin-actions">
                <button
  type="button"
  onClick={() =>
  activeAdminTab === "dashboard" || activeAdminTab === "enquiries"
    ? loadAdminEnquiries()
    : activeAdminTab === "gallery"
    ? loadGalleryItems()
    : loadAdminPackages()
}
  disabled={adminLoading || galleryBusy || packageBusy}
>
↻ Refresh
                </button>
                <button type="button" className="admin-logout" onClick={logoutAdmin}>Logout</button>
              </div>
            </div>

            
<div className="admin-management-tabs">
  <button
    type="button"
    className={activeAdminTab === "dashboard" ? "active" : ""}
    onClick={() => setActiveAdminTab("dashboard")}
  >
    Dashboard
  </button>

  <button
    type="button"
    className={activeAdminTab === "enquiries" ? "active" : ""}
    onClick={() => setActiveAdminTab("enquiries")}
  >
    Customer Enquiries
  </button>

  
<button
  type="button"
  className={activeAdminTab === "reviews" ? "active" : ""}
  onClick={() => {
    setActiveAdminTab("reviews");
    loadAdminReviews();
  }}
>
  Customer Reviews
</button>

  <button
    type="button"
    className={activeAdminTab === "gallery" ? "active" : ""}
    onClick={() => {
      setActiveAdminTab("gallery");
      setGalleryMessage("");
      setGalleryError("");
    }}
  >
    Photo Gallery
  </button>

  <button
    type="button"
    className={activeAdminTab === "packages" ? "active" : ""}
    onClick={() => {
      setActiveAdminTab("packages");
      setPackageMessage("");
      setPackageError("");
      loadAdminPackages();
    }}
  >
    Packages
  </button>
</div>

            {activeAdminTab === "dashboard" ? (
  <div className="admin-analytics">

    <div className="analytics-heading">
      <div>
        <p className="admin-eyebrow">BUSINESS OVERVIEW</p>
        <h3>Dashboard Analytics</h3>
        <p>Your FunFly Holidays enquiry performance at a glance.</p>
      </div>
      <span>Live enquiry data</span>
    </div>

    {adminError && <div className="admin-error">{adminError}</div>}

    <div className="analytics-stats-grid">
      <div className="analytics-stat">
        <span>Total Enquiries</span>
        <strong>{totalEnquiries}</strong>
        <small>All customer enquiries</small>
      </div>

      <div className="analytics-stat">
        <span>Pending</span>
        <strong>{pendingEnquiries}</strong>
        <small>Awaiting response</small>
      </div>

      <div className="analytics-stat">
        <span>Contacted</span>
        <strong>{contactedEnquiries}</strong>
        <small>Customers contacted</small>
      </div>

      <div className="analytics-stat">
        <span>Completed</span>
        <strong>{completedEnquiries}</strong>
        <small>Completed enquiries</small>
      </div>

      <div className="analytics-stat">
        <span>Total Travellers</span>
        <strong>{totalTravellers}</strong>
        <small>People across enquiries</small>
      </div>
    </div>

    <div className="analytics-content-grid">

      <div className="analytics-panel">
        <h3>Monthly Enquiries</h3>
        <p>Enquiries received during the last 6 months.</p>

        <div className="analytics-chart">
          {monthlyEnquiries.map((item, index) => (
            <div className="analytics-chart-column" key={index}>
              <strong>{item.count}</strong>
              <div className="analytics-bar-track">
                <div
                  className="analytics-bar"
                  style={{
                    height: `${Math.max(
                      5,
                      (item.count / maxMonthlyEnquiries) * 100
                    )}%`,
                  }}
                />
              </div>
              <small>{item.label}</small>
            </div>
          ))}
        </div>
      </div>

      <div className="analytics-panel">
        <h3>Popular Destinations</h3>
        <p>Most enquired packages and destinations.</p>

        {popularDestinations.length === 0 ? (
          <div className="analytics-empty">
            No destination data available yet.
          </div>
        ) : (
          <div className="analytics-destination-list">
            {popularDestinations.map(([name, count]) => (
              <div className="analytics-destination" key={name}>
                <strong>{name}</strong>
                <span>{count} enquiries</span>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>

    <div className="analytics-panel analytics-recent">
      <div className="analytics-recent-heading">
        <div>
          <h3>Recent Enquiries</h3>
          <p>Latest 5 customer enquiries.</p>
        </div>

        <button
          type="button"
          onClick={() => setActiveAdminTab("enquiries")}
        >
          View All
        </button>
      </div>

      {recentEnquiries.length === 0 ? (
        <div className="analytics-empty">
          No customer enquiries received yet.
        </div>
      ) : (
        <div className="analytics-recent-list">
          {recentEnquiries.map(item => (
            <div className="analytics-recent-item" key={item._id}>
              <div>
                <strong>{item.name || "Customer"}</strong>
                <small>
                  {item.packageName || item.destination || "General Enquiry"}
                </small>
              </div>

              <span className={`analytics-status ${(item.status || "Pending").toLowerCase()}`}>
                {item.status || "Pending"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>

  </div>
) : activeAdminTab === "enquiries" ? (
              <>
                <div className="admin-stat-card">
                  <span>Total Enquiries</span>
                  <strong>{adminEnquiries.length}</strong>
                </div>
                {adminError && <div className="admin-error">{adminError}</div>}
                <div className="admin-table-wrap">
                  <table className="admin-enquiry-table">
                    <thead>
                      <tr>
                        <th>Customer</th><th>Contact</th><th>Package / Destination</th>
                        <th>Travel Date</th>
                        <th>Persons</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adminLoading && adminEnquiries.length === 0 ? (
                        <tr><td colSpan="7">Loading enquiries...</td></tr>
                      ) : adminEnquiries.length === 0 ? (
                        <tr><td colSpan="7">No enquiries found yet.</td></tr>
                      ) : adminEnquiries.map((item) => (
                        <tr key={item._id}>
                          <td><strong>{item.name || "—"}</strong><small>{item.email || "—"}</small></td>
                          <td>{item.phone || "—"}</td>
                          <td><strong>{item.packageName || item.destination || "General Enquiry"}</strong></td>
                          <td>{item.travelDate ? new Date(item.travelDate).toLocaleDateString("en-IN") : "—"}</td>
                          <td>{item.travelers || 1}</td>
                          <td>
                            <select
                              aria-label={`Status for ${item.name || "enquiry"}`}
                              value={item.status || "Pending"}
                              onChange={(e) => updateAdminEnquiryStatus(item._id, e.target.value)}
                            >
                              <option>Pending</option><option>Contacted</option><option>Completed</option>
                            </select>
                          </td>
                          <td>
                          <button
                            type="button"
                            className="admin-delete-enquiry"
                            onClick={() => deleteAdminEnquiry(item._id)}
                          >
                            🗑 Delete
                          </button>
                        </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>

) : activeAdminTab === "reviews" ? (
  <div className="admin-gallery-manager">
    <div className="admin-gallery-intro">
      <div>
        <p className="admin-eyebrow">CUSTOMER FEEDBACK</p>
        <h3>Customer Reviews Manager</h3>
        <p>Review customer feedback and approve reviews to display on your website.</p>
      </div>

      <div className="admin-gallery-count">
        <strong>{adminReviews.length}</strong>
        <span>Total Reviews</span>
      </div>
    </div>

    {reviewError && <div className="admin-error">{reviewError}</div>}
    {reviewMessage && <div className="admin-success">{reviewMessage}</div>}

    {reviewLoading ? (
      <div className="admin-gallery-empty">Loading customer reviews...</div>
    ) : adminReviews.length === 0 ? (
      <div className="admin-gallery-empty">No customer reviews received yet.</div>
    ) : (
      <div className="admin-reviews-list">
        {adminReviews.map((review) => (
          <article className="admin-review-card" key={review._id}>
            <div className="admin-review-header">
              <div>
                <strong>{review.customerName}</strong>
                <small>{review.packageName || "General Experience"}</small>
              </div>

              <span className={`admin-review-status ${(review.status || "Pending").toLowerCase()}`}>
                {review.status || "Pending"}
              </span>
            </div>

            <div className="admin-review-stars">
              {"★".repeat(Math.max(0, Math.min(5, Number(review.rating) || 0)))}
              {"☆".repeat(5 - Math.max(0, Math.min(5, Number(review.rating) || 0)))}
            </div>

            <p>{review.comment}</p>

            <small>
              {review.createdAt
                ? new Date(review.createdAt).toLocaleDateString("en-IN")
                : ""}
            </small>

            <div className="admin-review-actions">
              <button
                type="button"
                onClick={() => updateAdminReviewStatus(review._id, "Approved")}
                disabled={reviewLoading || review.status === "Approved"}
              >
                ✓ Approve
              </button>

              <button
                type="button"
                onClick={() => updateAdminReviewStatus(review._id, "Rejected")}
                disabled={reviewLoading || review.status === "Rejected"}
              >
                ✕ Reject
              </button>

              <button
                type="button"
                onClick={() => deleteAdminReview(review._id)}
                disabled={reviewLoading}
              >
                🗑 Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    )}
  </div>
) : activeAdminTab === "gallery" ? (

              <div className="admin-gallery-manager">
                <div className="admin-gallery-intro">
                  <div>
                    <p className="admin-eyebrow">UPDATE YOUR WEBSITE PHOTOS</p>
                    <h3>Photo Gallery Manager</h3>
                    <p>Choose photos directly from your mobile or laptop. Uploaded photos appear in the public website gallery.</p>
                  </div>
                  <div className="admin-gallery-count"><strong>{galleryItems.length}</strong><span>Uploaded Photos</span></div>
                </div>

                <form className="admin-gallery-upload" onSubmit={uploadGalleryPhoto}>
                  <label className="admin-upload-dropzone">
                    <span className="admin-upload-icon">＋</span>
                    <strong>{galleryFile ? galleryFile.name : "Choose a photo from your device"}</strong>
                    <small>JPG, PNG or WEBP · Maximum 10 MB</small>
                    <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => { setGalleryFile(e.target.files?.[0] || null); setGalleryError(""); setGalleryMessage(""); }} />
                  </label>
                  <div className="admin-gallery-fields">
                    <label>Photo title<input type="text" value={galleryTitle} onChange={(e) => setGalleryTitle(e.target.value)} placeholder="Example: Munnar Trip Memories" maxLength="80" /></label>
                    <label>Category<select value={galleryCategory} onChange={(e) => setGalleryCategory(e.target.value)}><option>South India Tours</option><option>Kerala</option><option>Karnataka</option><option>Tamil Nadu</option><option>International Tours</option><option>Customer Memories</option><option>Other</option></select></label>
                  </div>
                  {galleryError && <div className="admin-error">{galleryError}</div>}
                  {galleryMessage && <div className="admin-success">{galleryMessage}</div>}
                  <button className="admin-upload-submit" type="submit" disabled={galleryBusy || !galleryFile}>{galleryBusy ? "Please wait..." : "Upload Photo to Website"}</button>
                </form>

                <div className="admin-gallery-list-heading"><h3>Uploaded Gallery Photos</h3><span>{galleryItems.length} photos</span></div>
                {galleryItems.length === 0 ? (
                  <div className="admin-gallery-empty">No photos uploaded yet. Choose a photo above to add it to your website gallery.</div>
                ) : (
                  <div className="admin-gallery-grid">
                    {galleryItems.map((photo) => (
                      <article className="admin-gallery-card" key={photo._id}>
                        <img src={photo.imageUrl} alt={photo.title || "FunFly gallery"} />
                        <div><strong>{photo.title || "FunFly Holidays"}</strong><small>{photo.category || "Travel Memories"}</small></div>
                        <button type="button" onClick={() => deleteGalleryPhoto(photo)} disabled={galleryBusy}>Delete Photo</button>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="admin-gallery-manager">
                <div className="admin-gallery-intro"><div><p className="admin-eyebrow">MANAGE YOUR TOUR CATALOGUE</p><h3>Tour Packages Manager</h3><p>Add, edit prices, hide or delete packages. Changes update the live website and quotation generator.</p></div><div className="admin-gallery-count"><strong>{adminPackages.length}</strong><span>Total Packages</span></div></div>
                <form className="admin-gallery-upload" onSubmit={savePackage}>
                  <h3>{editingPackageId ? "Edit Tour Package" : "Add New Tour Package"}</h3>
                  <div className="admin-gallery-fields">
                    <label>Package name<input required value={packageForm.name} onChange={e => setPackageForm(v => ({...v,name:e.target.value}))} placeholder="Example: Cochin – Munnar" /></label>
                    <label>Category<select value={packageForm.category} onChange={e => setPackageForm(v => ({...v,category:e.target.value}))}><option>Kerala</option><option>Karnataka</option><option>Tamil Nadu</option><option>International</option><option>Other</option></select></label>
                    <label>Duration<input required value={packageForm.days} onChange={e => setPackageForm(v => ({...v,days:e.target.value}))} placeholder="2D | 1N" /></label>
                    <label>Price per person (₹)<input required type="number" min="0" value={packageForm.price} onChange={e => setPackageForm(v => ({...v,price:e.target.value}))} placeholder="6999" /></label>
                    <label>Tag<input value={packageForm.tag} onChange={e => setPackageForm(v => ({...v,tag:e.target.value}))} placeholder="Popular" /></label>
                    <label>Image URL<input required type="url" value={packageForm.image} onChange={e => setPackageForm(v => ({...v,image:e.target.value}))} placeholder="https://..." /></label>
                  </div>
                  <label style={{display:"flex",alignItems:"center",gap:10,marginTop:12}}><input type="checkbox" checked={packageForm.isActive} onChange={e => setPackageForm(v => ({...v,isActive:e.target.checked}))} /> Show this package on website</label>
                  {packageError && <div className="admin-error">{packageError}</div>}{packageMessage && <div className="admin-success">{packageMessage}</div>}
                  <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:16}}><button className="admin-upload-submit" type="submit" disabled={packageBusy}>{packageBusy ? "Saving..." : editingPackageId ? "Save Package Changes" : "Add Package"}</button>{editingPackageId && <button type="button" onClick={() => {setEditingPackageId("");setPackageForm({name:"",category:"Kerala",days:"2D | 1N",tag:"Popular",image:"",price:"",isActive:true});}} className="admin-upload-submit">Cancel Edit</button>}</div>
                </form>
                <div className="admin-gallery-list-heading"><h3>All Tour Packages</h3><span>{adminPackages.length} packages</span></div>
                <div className="admin-gallery-grid">{adminPackages.map(item => <article className="admin-gallery-card admin-package-card" key={item._id}><img src={item.image} alt={item.name}/><div><strong>{item.name}</strong><small>{item.category} · {item.days} · ₹{Number(item.price).toLocaleString("en-IN")} / person</small><small>{item.isActive ? "Visible on website" : "Hidden from website"}</small></div><button type="button" onClick={() => startEditPackage(item)} disabled={packageBusy}>Edit</button><button type="button" onClick={() => togglePackageVisibility(item)} disabled={packageBusy}>{item.isActive ? "Hide" : "Show"}</button><button type="button" onClick={() => deleteTourPackage(item)} disabled={packageBusy}>Delete</button></article>)}</div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // =====================================
  // PHOTO GALLERY PAGE
  // =====================================

  if (showPhotoGallery) {
    return (
      <div className="full-gallery-page">
        <div className="full-gallery-header">
          <div>
            <span className="section-label">
              FUNFLY HOLIDAYS
            </span>

            <h1>Our Travel Photo Gallery</h1>

            <p>
              Explore beautiful moments and unforgettable destinations.
            </p>
          </div>

          <button
            className="back-website-btn"
            onClick={() => {
              setShowPhotoGallery(false);
              window.scrollTo(0, 0);
            }}
          >
            ← BACK TO WEBSITE
          </button>
        </div>

        <div className="full-gallery-grid">
          {(galleryItems.length ? galleryItems : galleryPhotos.map((photo, index) => ({ _id: photo, imageUrl: `https://images.unsplash.com/${photo}?w=1000`, title: `FunFly Travel Photo ${index + 1}` }))).map((photo, index) => (
            <div className="full-gallery-image" key={photo._id || photo.imageUrl}>
              <img src={photo.imageUrl} alt={photo.title || `FunFly Travel Photo ${index + 1}`} loading="lazy" />
            </div>
          ))}
        </div>

        <div className="gallery-bottom-back">
          <button
            className="back-website-btn"
            onClick={() => {
              setShowPhotoGallery(false);
              window.scrollTo(0, 0);
            }}
          >
            ← BACK TO WEBSITE
          </button>
        </div>
      </div>
    );
  }

  // =====================================
  // AUTO QUOTATION GENERATOR PAGE
  // =====================================

  if (showQuotation) {
    return (
      <div className="quotation-page">
        <div className="quotation-header">
          <button onClick={closeQuotation}>
            ← Back to Website
          </button>

          <h2>FUNFLY HOLIDAYS</h2>
          <p>Holidays - Explode</p>
        </div>

        <div className="quotation-container">
          <div className="quotation-title">
            <span className="section-label">
              YOUR TRIP DETAILS
            </span>

            <h1>Auto Quotation Generator</h1>

            <p>Your journey, our responsibility.</p>
          </div>

          {/* PACKAGE SELECTION */}

          <div className="quotation-package">
            <span>SELECT YOUR PACKAGE</span>

            <select
              value={selectedPackage?.name || ""}
              onChange={handleQuotationPackageChange}
            >
              <option value="">Choose a tour package</option>

              {tourPackages.map((item) => (
                <option key={item.name} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>

            {selectedPackage && (
              <>
                <h2>{selectedPackage.name}</h2>
                <p>{selectedPackage.category}</p>
                <p>{selectedPackage.days}</p>
              </>
            )}
          </div>

          {/* CUSTOMER DETAILS */}

          <div className="quotation-form">
            <h3>Customer Details</h3>

            <label>Customer Name *</label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={quotationData.name}
              onChange={updateQuotation}
              required
            />

            <label>Mobile Number *</label>

            <input
              type="tel"
              name="mobile"
              placeholder="Enter mobile number"
              value={quotationData.mobile}
              onChange={updateQuotation}
              pattern="[+]?[0-9 ]{10,15}"
              required
            />

            <label>Travel Date *</label>

            <input
              type="date"
              name="date"
              min={new Date().toISOString().split("T")[0]}
              value={quotationData.date}
              onChange={updateQuotation}
              required
            />

            <label>Number of Persons *</label>

            <input
              type="number"
              name="persons"
              min="1"
              max="100"
              value={quotationData.persons}
              onChange={updateQuotation}
              required
            />
          </div>

          {/* QUOTATION SUMMARY */}

          <div className="quotation-summary">
            <h3>Quotation Summary</h3>

            <div>
              <span>Selected Package</span>
              <strong>
                {selectedPackage?.name || "Not selected"}
              </strong>
            </div>

            <div>
              <span>Price Per Person</span>

              <strong>
                ₹{packagePrice.toLocaleString("en-IN")}
              </strong>
            </div>

            <div>
              <span>Number of Persons</span>

              <strong>{quotationPersons}</strong>
            </div>

            <div className="quotation-total">
              <span>Total Amount</span>

              <strong>
                ₹{totalAmount.toLocaleString("en-IN")}
              </strong>
            </div>

            <p className="quotation-note">
              * Sample quotation only. Final package price may vary
              based on travel date and availability.
            </p>
          </div>

          {/* QUOTATION ACTIONS */}

          <div className="quotation-actions">
            <button
              type="button"
              className="quotation-pdf"
              onClick={() => window.print()}
            >
              Download PDF
            </button>

            <button
              type="button"
              className="quotation-whatsapp"
              onClick={shareQuotation}
              disabled={
                !selectedPackage ||
                !quotationData.name.trim() ||
                !quotationData.mobile.trim() ||
                !quotationData.date
              }
            >
              <MessageCircle size={17} />
              Share on WhatsApp
            </button>
          </div>

          {/* QUOTATION FOOTER */}

          <div className="quotation-footer">
            <h3>FUNFLY HOLIDAYS</h3>

            <p>+91 78100 65579</p>
            <p>syuvan171@gmail.com</p>
            <p>Namakkal, Tamil Nadu - 627015</p>
            <p>UDYAM-TN-14-0113923</p>
          </div>
        </div>
      </div>
    );
  }

  // =====================================
  // MAIN WEBSITE
  // =====================================

  return (
    <div className="website">
            {/* COMMON FIXED NAVBAR */}

      <header className="header">
        <a
          href="#home"
          className="logo-section"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src="/funfly-logo.png"
            alt="FunFly Logo"
          />

          <div className="logo-name">
            <h2>FUNFLY HOLIDAYS</h2>
            <span>Holidays-Explode</span>
          </div>
        </a>

        <button
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={25} /> : <span>☰</span>}
        </button>

        <nav className={`navbar ${menuOpen ? "navbar-open" : ""}`}>
          <a
            href="#home"
            className={activeNav === "home" ? "nav-active" : ""}
            onClick={() => {
              setActiveNav("home");
              setMenuOpen(false);
            }}
          >
            <Home size={16} />
            Home
          </a>

          <a
            href="#packages"
            className={activeNav === "packages" ? "nav-active" : ""}
            onClick={() => {
              setActiveNav("packages");
              setMenuOpen(false);
            }}
          >
            <MapPin size={16} />
            Destinations
          </a>

          <a
            href="#gallery"
            className={activeNav === "gallery" ? "nav-active" : ""}
            onClick={() => {
              setActiveNav("gallery");
              setMenuOpen(false);
            }}
          >
            <Images size={16} />
            Gallery
          </a>

          <a
            href="#about"
            className={activeNav === "about" ? "nav-active" : ""}
            onClick={() => {
              setActiveNav("about");
              setMenuOpen(false);
            }}
          >
            <Info size={16} />
            About
          </a>

          <a
            href="#contact"
            className={activeNav === "contact" ? "nav-active" : ""}
            onClick={() => {
              setActiveNav("contact");
              setMenuOpen(false);
            }}
          >
            <Phone size={16} />
            Contact
          </a>
        </nav>

        {/* RIGHT SIDE */}

        <div className="header-right">
          <a
            href="tel:+917810065579"
            className="header-phone"
          >
            <span className="online-dot"></span>
            <Phone size={15} />
            +91 78100 65579
          </a>

          {/* HEADER ENQUIRE NOW - GENERAL ENQUIRY POPUP */}

          <button
            className="enquire-btn"
            onClick={() => openEnquiry()}
          >
            ENQUIRE NOW
            <Send size={15} />
          </button>
        </div>
      </header>

      {/* HOME SECTION */}

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">
            ✨ 100% CUSTOMIZED & SAFE TOUR PACKAGES
          </span>

          <h1>FUNFLY HOLIDAYS</h1>

          <h2>Best Travel Agency in Namakkal</h2>

          <p>
            From the misty tea hills of Munnar to the pristine
            beaches of Bali & thrilling College IV trips,
            create memories that last forever.
          </p>
        </div>

        <div className="stats">
          <div className="stat-card">
            <h2>8+ Years</h2>
            <p>Industry Experience</p>
          </div>

          <div className="stat-card">
            <h2>500+</h2>
            <p>Happy Customers</p>
          </div>

          <div className="stat-card">
            <h2>Govt. Regd</h2>
            <p>UDYAM-TN-14-0113923</p>
          </div>

          <div className="stat-card">
            <h2>24/7</h2>
            <p>On-Trip Manager Support</p>
          </div>
        </div>
      </section>

      {/* PACKAGES SECTION */}

      <section className="packages-section" id="packages">
        <div className="packages-heading">
          <div>
            <h2>Our Tour Packages</h2>

            <p>
              From stays and transport to local sightseeing,
              we've got your entire trip sorted.
            </p>
          </div>

          {/* PACKAGES TOP-RIGHT ENQUIRE NOW - QUOTATION GENERATOR */}

          <button
            className="enquire-btn"
            onClick={openQuotation}
          >
            Enquire Now
            <Send size={15} />
          </button>
        </div>

        {/* CATEGORY FILTERS */}

        <div className="category-filters">
          <button
            className={activeCategory === "All" ? "active" : ""}
            onClick={() => {
              setActiveCategory("All");
              setShowAll(false);
            }}
          >
            ✨ All Places ({tourPackages.length})
          </button>

          <button
            className={activeCategory === "Kerala" ? "active" : ""}
            onClick={() => {
              setActiveCategory("Kerala");
              setShowAll(false);
            }}
          >
            🌴 Kerala ({tourPackages.filter(item => item.category === "Kerala").length})
          </button>

          <button
            className={activeCategory === "Karnataka" ? "active" : ""}
            onClick={() => {
              setActiveCategory("Karnataka");
              setShowAll(false);
            }}
          >
            🏞 Karnataka ({tourPackages.filter(item => item.category === "Karnataka").length})
          </button>

          <button
            className={activeCategory === "Tamil Nadu" ? "active" : ""}
            onClick={() => {
              setActiveCategory("Tamil Nadu");
              setShowAll(false);
            }}
          >
            🛕 Tamil Nadu ({tourPackages.filter(item => item.category === "Tamil Nadu").length})
          </button>
        </div>

        {/* PACKAGE CARDS */}

        <div className="packages-grid">
          {visiblePackages.map((item) => (
            <div className="package-card" key={item.name}>
              <div className="package-image">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                />

                <span className="package-tag">
                  {item.tag}
                </span>
              </div>

              <div className="package-details">
                <h3>{item.name}</h3>

                <div className="package-info">
                  <span>
                    <MapPin size={15} />
                    {item.category}
                  </span>

                  <span>
                    <Clock size={15} />
                    {item.days}
                  </span>
                </div>

                {/* INDIVIDUAL PACKAGE ENQUIRY POPUP */}

                <button
                  className="package-enquire"
                  onClick={() => openEnquiry(item)}
                >
                  ENQUIRE NOW
                  <Send size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* VIEW MORE */}

        {filteredPackages.length > 8 && (
          <div className="view-more-container">
            <button
              className="view-more-btn"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll
                ? "View Less ↑"
                : "View More Packages +"}
            </button>
          </div>
        )}
      </section>

      {/* WHY CHOOSE SECTION */}

      <section className="why-section" id="why-us">
        <div className="why-left">
          <span className="section-label">
            THE FUNFLY ADVANTAGE
          </span>

          <h2>
            Why Hundreds of Travelers Choose FunFly Holidays
          </h2>

          <p className="why-description">
            We believe a holiday shouldn't just be a hotel
            booking; it should be a memorable lifetime story
            without stress, rush, or surprise expenses.
          </p>

          <div className="why-grid">
            <div className="why-card">
              <CheckCircle size={27} />
              <h3>Direct Local Network</h3>
              <p>
                No middlemen fees. We own direct contracts
                with premier resorts, houseboats, and
                verified luxury cabs.
              </p>
            </div>

            <div className="why-card">
              <CheckCircle size={27} />
              <h3>100% Tailored Itineraries</h3>
              <p>
                Travel at your own pace. We customize
                every hour to match your travel style.
              </p>
            </div>

            <div className="why-card">
              <CheckCircle size={27} />
              <h3>Dedicated Trip Coordinators</h3>
              <p>
                A personal trip coordinator supports
                you 24/7 until you return home safely.
              </p>
            </div>

            <div className="why-card">
              <CheckCircle size={27} />
              <h3>Best Rate Guarantee</h3>
              <p>
                Transparent quotes with clear bills
                and zero hidden checkout charges.
              </p>
            </div>
          </div>
        </div>

        <div className="why-right">
          <img
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1000"
            alt="Beautiful mountain destination"
          />

          <div className="rating-card">
            <div className="rating-icon">
              <Star size={25} fill="currentColor" />
            </div>

            <div>
              <h3>4.9 / 5.0 Rating</h3>
              <h4>500+ Happy Reviews</h4>

              <p>
                "Exceptional hospitality, on-time cab pickup
                and genuine care for families."
              </p>
            </div>
          </div>
        </div>
      </section>

{/* CUSTOMER REVIEWS SECTION */}
<section className="reviews-section" id="reviews">
  <div className="reviews-container">
    <div className="reviews-heading">
      <span>TRAVELLER EXPERIENCES</span>
      <h2>What Our Customers Say</h2>
      <p>Real experiences from our happy travellers.</p>
    </div>

    <div className="reviews-grid">
      {approvedReviews.length > 0 ? (
        approvedReviews.map((review) => (
          <div className="review-card" key={review._id}>
            <div className="review-stars">
              {"★".repeat(review.rating)}
              {"☆".repeat(5 - review.rating)}
            </div>
            <p>"{review.comment}"</p>
            <h3>{review.customerName}</h3>
            <small>{review.packageName}</small>
          </div>
        ))
      ) : (
        <p className="no-reviews">
          Be the first to share your travel experience!
        </p>
      )}
    </div>

    <button
      className="write-review-btn"
      onClick={() => setShowReviewForm(true)}
    >
      Write a Review <Star size={17} />
    </button>

    {showReviewForm && (
      <div className="review-modal-overlay">
        <div className="review-modal">
          <button
            className="review-close-btn"
            onClick={() => setShowReviewForm(false)}
          >
            ×
          </button>

          <h2>Share Your Experience</h2>
          <p>Your feedback means a lot to us!</p>

          <form onSubmit={submitCustomerReview}>
            <input
              type="text"
              placeholder="Your Name"
              value={reviewName}
              onChange={(e) => setReviewName(e.target.value)}
              required
            />

            <select
              value={reviewRating}
              onChange={(e) => setReviewRating(e.target.value)}
            >
              <option value="5">★★★★★ - Excellent</option>
              <option value="4">★★★★ - Very Good</option>
              <option value="3">★★★ - Good</option>
              <option value="2">★★ - Average</option>
              <option value="1">★ - Poor</option>
            </select>

            <input
              type="text"
              placeholder="Package Name (Optional)"
              value={reviewPackage}
              onChange={(e) => setReviewPackage(e.target.value)}
            />

            <textarea
              placeholder="Write your travel experience..."
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              required
            />

            <button type="submit" disabled={reviewLoading}>
              {reviewLoading ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        </div>
      </div>
    )}
  </div>
</section>

            {/* GALLERY SECTION */}

      <section className="gallery-section" id="gallery">
        <span className="section-label">
          REAL TRAVELLED MOMENTS
        </span>

        <h2>Captured Moments & Stories</h2>

        <div className="gallery-grid">
          {(galleryItems.length ? galleryItems : galleryPhotos.map((photo, index) => ({ _id: photo, imageUrl: `https://images.unsplash.com/${photo}?w=700`, title: `FunFly Travel Memory ${index + 1}` }))).map((photo, index) => (
            <div className="gallery-image" key={photo._id || photo.imageUrl}>
              <img src={photo.imageUrl} alt={photo.title || `FunFly Travel Memory ${index + 1}`} loading="lazy" />
            </div>
          ))}
        </div>

        <div className="gallery-button-container">
          <button
            className="view-gallery-btn"
            onClick={() => {
              setShowPhotoGallery(true);
              window.scrollTo(0, 0);
            }}
          >
            VIEW PHOTO GALLERY
            <Images size={18} />
          </button>
        </div>
      </section>

      {/* ABOUT SECTION */}

      <section className="about-section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000"
            alt="FunFly mountain travel"
          />

          <div className="experience-badge">
            <p>8+ Years Experience</p>
            <h3>Govt. Regd: UDYAM-TN-14-0113923</h3>
          </div>
        </div>

        <div className="about-content">
          <span className="section-label">
            ABOUT FUNFLY HOLIDAYS NAMAKKAL
          </span>

          <h2>
            Premier Tour Operator Based in Namakkal, Tamil Nadu
          </h2>

          <p>
            Founded with the vision to make travel seamless,
            trustworthy, and unforgettable, FUNFLY HOLIDAYS
            is headquartered in Namakkal, Tamil Nadu, and
            aims to make every journey memorable.
          </p>

          <p>
            Whether you are planning a family holiday in
            misty Munnar, an educational college industrial
            visit in Goa or Kerala, a serene pilgrimage to
            Rameshwaram, or group tours across Karnataka
            and Tamil Nadu, our team coordinates your trip
            with utmost care.
          </p>

          <div className="about-stats">
            <div>
              <h3>8+ Years</h3>
              <p>Experience</p>
            </div>

            <div>
              <h3>500+</h3>
              <p>Happy Trips</p>
            </div>

            <div>
              <h3>100%</h3>
              <p>Customer Care</p>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}

      
<section className="reviews-section">
  <span className="section-label">
    TRAVELER STORIES
  </span>

  <h2>Loved by Hundreds of Happy Travelers</h2>

  <p>
    Read honest reviews from families, couples,
    and college groups who journeyed with us.
  </p>

  <div className="reviews-grid">
    {[
      {
        name: "Karthik R.",
        city: "Chennai",
        trip: "Cochin – Munnar, 2D/1N",
        review:
          "Our Munnar family trip arranged by FunFly was unbelievable! The driver was very polite, hotel had misty mountain views, and the pricing was super genuine. Highly recommended!",
        rating: 5,
        sample: true,
      },
      {
        name: "Priya & Vignesh",
        city: "Coimbatore",
        trip: "Munnar & Alleppey Honeymoon",
        review:
          "Booked our honeymoon to Alleppey houseboat and Munnar. The candle light dinner and flower decoration were magical. 10/10 service by the team!",
        rating: 5,
        sample: true,
      },
      {
        name: "Suresh Kumar",
        city: "Salem",
        trip: "Goa, College IV Tour",
        review:
          "Organized our college IV to Goa with 45 students. Everything from luxury bus, beach resort, buffet food, and party cruise was perfectly handled!",
        rating: 5,
        sample: true,
      },
    ].concat(
      approvedReviews.map((review) => ({
        name: review.customerName,
        city: "",
        trip: review.packageName || "FunFly Holidays",
        review: review.comment,
        rating: Math.max(0, Math.min(5, Number(review.rating) || 0)),
        sample: false,
      }))
    ).map((review, index) => (
      <div className="review-card" key={review.sample ? `sample-${index}` : `customer-${approvedReviews[index - 3]?._id || index}`}>
        <div className="review-top">
          <div className="review-stars">
            {"★".repeat(review.rating)}
            {"☆".repeat(5 - review.rating)}
          </div>

          <span>Verified Trip</span>
        </div>

        <p className="review-text">
          "{review.review}"
        </p>

        <div className="review-footer">
          <div>
            <h4>{review.name}</h4>
            {review.city && <span>{review.city}</span>}
          </div>

          <div className="review-trip">
            {review.trip}
          </div>
        </div>
      </div>
    ))}
  </div>
</section>

      {/* FAQ SECTION */}

      <section className="faq-section">
        <span className="section-label">
          GOT QUESTIONS?
        </span>

        <h2>Frequently Asked Questions</h2>

        {[
          {
            q: "How do I book a tour package?",
            a: "Choose your preferred package and click Enquire Now. Fill in your details and send your enquiry through WhatsApp.",
          },
          {
            q: "Can I customize my travel package?",
            a: "Yes! FunFly Holidays offers customized travel packages based on your dates, budget, group size and preferences.",
          },
          {
            q: "Do you arrange college industrial visits?",
            a: "Yes! We coordinate college IV trips, including transport, accommodation, food and sightseeing.",
          },
          {
            q: "Is customer support available during the trip?",
            a: "Yes! We provide on-trip support to help coordinate your travel arrangements.",
          },
          {
            q: "Can I book a family or honeymoon package?",
            a: "Yes! We arrange family holidays, honeymoon trips and group tours.",
          },
        ].map((faq, index) => (
          <details className="faq-item" key={index}>
            <summary>
              {faq.q}
              <span>+</span>
            </summary>

            <p>{faq.a}</p>
          </details>
        ))}
      </section>

      {/* CONTACT SECTION */}

      <section className="contact-section" id="contact">
        <div className="contact-left">
          <span className="section-label">
            GET IN TOUCH
          </span>

          <h2>
            Plan Your Next Dream Vacation with Us
          </h2>

          <p className="contact-description">
            Have specific travel dates, group requirements,
            or budget constraints? Send us a message and
            our tour planning expert will prepare a custom
            plan for you.
          </p>

          <div className="contact-info-card">
            <Phone size={23} />
            <div>
              <span>Call / WhatsApp Support</span>
              <h3>7810065579</h3>
            </div>
          </div>

          <div className="contact-info-card">
            <Mail size={23} />
            <div>
              <span>Official Email</span>
              <h3>syuvan171@gmail.com</h3>
            </div>
          </div>

          <div className="contact-info-card">
            <MapPin size={23} />
            <div>
              <span>Head Office</span>
              <h3>Namakkal, Tamil Nadu – 627015</h3>
            </div>
          </div>

          <div className="contact-info-card">
            <Clock size={23} />
            <div>
              <span>Operating Hours</span>
              <h3>24/7 Available for Guests On Tour</h3>
            </div>
          </div>
        </div>

        {/* CONTACT FORM */}

        <div className="contact-form-card">
          <h2>Request a Free Callback</h2>

          <p>
            Fill out your travel preferences below.
          </p>

          <form onSubmit={handleEnquirySubmit}>
            <label>Your Name *</label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />

            <label>Mobile Number *</label>

            <input
              type="tel"
              name="mobile"
              placeholder="Enter mobile number"
              value={formData.mobile}
              onChange={handleInputChange}
              pattern="[+]?[0-9 ]{10,15}"
              required
            />

            <label>Interested Place</label>

            <select
              name="destination"
              value={formData.destination}
              onChange={handleInputChange}
            >
              <option value="">Select destination</option>
              <option value="Kerala Tours">Kerala Tours</option>
              <option value="Tamil Nadu Tours">Tamil Nadu Tours</option>
              <option value="Karnataka Tours">Karnataka Tours</option>
              <option value="Honeymoon Specials">Honeymoon Specials</option>
              <option value="Goa / Group Tour">Goa / Group Tour</option>
              <option value="International Tours">International Tours</option>
            </select>

            <label>Email (Optional)</label>

            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleInputChange}
            />

            <label>Message / Requirements</label>

            <textarea
              placeholder="Tell us about your travel plans"
              rows="4"
              value={formData.message}
              onChange={(e) =>
                setFormData((previous) => ({
                  ...previous,
                  message: e.target.value,
                }))
              }
            />

            <button
              type="submit"
              className="contact-submit"
            >
              Submit Travel Request
              <Send size={17} />
            </button>
          </form>
        </div>
      </section>
            {/* FOOTER */}

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-logo">
            <img
              src="/funfly-logo.png"
              alt="FunFly Holidays"
            />

            <p>
              Discover the world with FunFly Holidays.
              Your journey, our responsibility.
            </p>

            <p className="footer-reg">
              Regd: UDYAM-TN-14-0113923
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="#packages">All Tour Packages</a>
            <a href="#gallery">Photo Gallery</a>
            <a href="#about">About Us</a>
            <a href="#contact">Contact Support</a>
          </div>

          <div className="footer-team">
            <h3>Our Team</h3>

            <p>
              <strong>Founder:</strong> Yuvansankar
            </p>

            <p>
              <strong>Co-Founder:</strong> Tharun
            </p>

            <p>
              <strong>Travel Crew:</strong> Vikash, Dharun
            </p>

            <p>
              <strong>Coordinators:</strong> Deepak, Deepan, Joshva
            </p>
          </div>

          <div className="footer-contact">
            <h3>Direct Reach</h3>

            <p>+91 78100 65579</p>
            <p>syuvan171@gmail.com</p>
            <p>Namakkal, Tamil Nadu - 627015</p>

            <a
              href="https://www.instagram.com/fun_fly_holidays_offical_/"
              target="_blank"
              rel="noreferrer"
            >
              <p>
                Instagram: @fun_fly_holidays_offical_
              </p>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 FunFly Holidays. All Rights Reserved.
          <button type="button" className="footer-admin-link" onClick={openAdmin}>
            Admin Login
          </button>
        </div>
      </footer>

      {/* GENERAL ENQUIRY POPUP */}

      {showEnquiry && (
        <div
          className="enquiry-overlay"
          onClick={closeEnquiry}
        >
          <div
            className="enquiry-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="enquiry-header">
              <div>
                <span>
                  ENQUIRY & CUSTOMIZATION
                </span>

                <h2>
                  {selectedPackage?.name || "Plan Your Dream Trip"}
                </h2>

                <p>
                  {selectedPackage
                    ? `${selectedPackage.days} · Request a Quote`
                    : "Customised Travel Package"}
                </p>
              </div>

              <button
                className="close-enquiry"
                onClick={closeEnquiry}
                type="button"
              >
                <X size={23} />
              </button>
            </div>

            <form
              className="enquiry-form"
              onSubmit={handleEnquirySubmit}
            >
              <div className="form-group full-width">
                <label>Your Full Name *</label>

                <div className="input-wrapper">
                  <UserRound size={18} />

                  <input
                    type="text"
                    name="name"
                    placeholder="e.g. Anand Kumar"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Mobile Number (WhatsApp) *</label>

                <div className="input-wrapper">
                  <Phone size={17} />

                  <input
                    type="tel"
                    name="mobile"
                    placeholder="+91 98765 43210"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    pattern="[+]?[0-9 ]{10,15}"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address</label>

                <div className="input-wrapper">
                  <Mail size={17} />

                  <input
                    type="email"
                    name="email"
                    placeholder="name@gmail.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Travel Date</label>

                <div className="input-wrapper">
                  <CalendarDays size={18} />

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Persons Count</label>

                <div className="input-wrapper">
                  <Users size={18} />

                  <input
                    type="number"
                    name="persons"
                    min="1"
                    max="100"
                    value={formData.persons}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group full-width">
                <label>Special Requests / Customizations</label>

                <textarea
                  name="message"
                  placeholder="e.g. Need hotel with mountain view, pickup from Coimbatore/Salem..."
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="3"
                />
              </div>

              <div className="enquiry-actions full-width">
                <button
                  type="submit"
                  className="send-enquiry"
                >
                  Send Enquiry
                </button>

                <button
                  type="button"
                  className="whatsapp-enquiry"
                  onClick={openWhatsApp}
                >
                  <MessageCircle size={18} />
                  WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FLOATING WHATSAPP */}

      <a
        href="https://wa.me/917810065579"
        target="_blank"
        rel="noreferrer"
        className="whatsapp-btn"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={29} />
      </a>
    </div>
  );
}

export default App;