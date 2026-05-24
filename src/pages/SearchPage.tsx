import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, Mic, Camera, Settings, Image, Newspaper, Play, Map as MapIcon,
  X, Upload, ChevronDown, ChevronUp, Globe, Link2, Share2, Info, ArrowRight,
  Clock, PlayCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import AppsMenu from '../components/AppsMenu';
import { motion, AnimatePresence } from 'framer-motion';
import ProfileMenu from '../components/ProfileMenu';
import { updateSEO } from '../utils/seo';
import { 
  searchItems, 
  imageResults, 
  videoResults, 
  newsResults, 
  peopleAlsoAsk, 
  relatedSearches, 
  knowledgeGraphs
} from '../data/searchData';
import type { 
  SearchResult,
  ImageResult,
  VideoResult,
  KnowledgeGraph
} from '../data/searchData';

const logo = '/rizqara.png';

const SearchPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearched, setIsSearched] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  const [isListening, setIsListening] = useState(false);
  const [isLensOpen, setIsLensOpen] = useState(false);
  
  // Custom states for premium interactivity
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [expandedPAA, setExpandedPAA] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState<ImageResult | null>(null);
  const [playingVideo, setPlayingVideo] = useState<VideoResult | null>(null);
  const [searchTime, setSearchTime] = useState(0.34);
  const [searchCount, setSearchCount] = useState(17);

  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Premium SEO updates
  useEffect(() => {
    if (isSearched && searchQuery) {
      updateSEO(
        `${searchQuery} - Rizqara Search`,
        `Lightning-fast privacy-focused search results for ${searchQuery} on Rizqara.`
      );
    } else {
      updateSEO(
        "Rizqara",
        "Rizqara is a premium, privacy-focused search engine and comprehensive digital ecosystem delivering lightning-fast query results, secure communication, and smart planning tools."
      );
    }
  }, [isSearched, searchQuery]);

  // Suggestions vocabulary
  const allSuggestions = [
    "rizqara",
    "rizqara tech",
    "rizqara shop",
    "rizqara global education",
    "rizqara restaurant",
    "rizqara science and innovation club",
    "rizqara times",
    "rizqara foundation",
    "rizqara pos system",
    "rizqara solution",
    "getprojects",
    "pengu tech",
    "elevatecv",
    "admission bondu",
    "zero code academy",
    "jeevita",
    "voca messenger",
    "velvii dating",
    "rizqara healthcare",
    "rizqara extraction",
    "the higher academy of symbols",
    "symbols academy",
    "pengu inc",
    "pengu ai",
    "humanity public library",
    "quakeshield",
    "aurangzeb sunny portfolio",
    "quickhire",
    "techno care academy",
    "lovedetox",
    "auraz ecommerce",
    "sunflix",
    "aura movies",
    "dr khairul islam",
    "habiba khairy"
  ];

  // Auto-complete suggestion filter
  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }
    const filtered = allSuggestions.filter(item => 
      item.toLowerCase().includes(query.toLowerCase()) && 
      item.toLowerCase() !== query.toLowerCase()
    );
    setSuggestions(filtered.slice(0, 6));
  }, [query]);

  // Click outside suggestions logic
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        suggestionsRef.current && 
        !suggestionsRef.current.contains(e.target as Node) &&
        inputRef.current && 
        !inputRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Main search action
  const handleSearch = (e?: React.FormEvent, customQuery?: string) => {
    e?.preventDefault();
    const finalQuery = (customQuery !== undefined ? customQuery : query).trim();
    if (!finalQuery) return;

    setQuery(finalQuery);
    setSearchQuery(finalQuery);
    setShowSuggestions(false);
    
    // Simulate query metrics
    setSearchTime(parseFloat((0.15 + Math.random() * 0.25).toFixed(2)));
    const filteredResults = getFilteredResults(finalQuery);
    setSearchCount(filteredResults.length);
    
    setIsSearched(true);
  };

  // Keyboard navigation for suggestions
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // Speech Recognition hook
  useEffect(() => {
    let recognition: any;
    if (isListening) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setQuery(transcript);
          setIsListening(false);
          handleSearch(undefined, transcript);
        };

        recognition.onerror = () => {
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognition.start();
      } else {
        alert("Speech recognition is not supported in this browser.");
        setIsListening(false);
      }
    }
    return () => {
      if (recognition) recognition.stop();
    };
  }, [isListening]);

  // Filtering systems
  const getFilteredResults = (q: string) => {
    const norm = q.toLowerCase().trim();
    if (!norm) return searchItems;
    
    // If query is exactly 'rizqara', let's show group first, followed by others
    if (norm === 'rizqara') {
      return [...searchItems].sort((a, b) => {
        const aGroup = a.title.toLowerCase().includes('group');
        const bGroup = b.title.toLowerCase().includes('group');
        if (aGroup && !bGroup) return -1;
        if (!aGroup && bGroup) return 1;
        return 0;
      });
    }

    // Otherwise, filter items matching the query
    let filtered = searchItems.filter(item => 
      item.title.toLowerCase().includes(norm) ||
      item.desc.toLowerCase().includes(norm) ||
      item.category.toLowerCase().includes(norm) ||
      item.keywords.some(k => k.toLowerCase().includes(norm))
    );

    // Intelligent term fallback: if strict phrase match is empty, check query terms
    if (filtered.length === 0) {
      const stopWords = ['app', 'the', 'and', 'for', 'web', 'link', 'click', 'show', 'of', 'in', 'on', 'with', 'a', 'to'];
      const queryTerms = norm.split(/\s+/).filter(word => word.length > 1 && !stopWords.includes(word));
      if (queryTerms.length > 0) {
        filtered = searchItems.filter(item => {
          const titleLower = item.title.toLowerCase();
          const descLower = item.desc.toLowerCase();
          const catLower = item.category.toLowerCase();
          const keywordsLower = item.keywords.map(k => k.toLowerCase());
          
          return queryTerms.some(word => 
            titleLower.includes(word) ||
            descLower.includes(word) ||
            catLower.includes(word) ||
            keywordsLower.some(k => k.includes(word))
          );
        });
      }
    }

    // Compute relevance scores for each matching item
    const scored = filtered.map(item => {
      const titleLower = item.title.toLowerCase();
      const descLower = item.desc.toLowerCase();
      let score = 0;

      // Exact or prefix title match
      if (titleLower === norm) score += 200;
      else if (titleLower.startsWith(norm)) score += 100;
      else if (titleLower.includes(norm)) score += 50;

      // Substring word match
      const queryWords = norm.split(/\s+/).filter(w => w.length > 1);
      queryWords.forEach(word => {
        if (titleLower.includes(word)) score += 20;
        if (item.category.toLowerCase().includes(word)) score += 15;
        if (item.keywords.some(k => k.toLowerCase().includes(word))) score += 10;
        if (descLower.includes(word)) score += 5;
      });

      // Special handling: if query contains specific sub-brand keywords, boost them significantly over general "group" results
      const isGroup = titleLower.includes('group') || item.category.toLowerCase().includes('group');
      
      const hasSpecificBrandKeywords = 
        norm.includes('tech') || 
        norm.includes('pos') || 
        norm.includes('velvii') || 
        norm.includes('jeevita') || 
        norm.includes('foundation') || 
        norm.includes('times') || 
        norm.includes('club') || 
        norm.includes('science') || 
        norm.includes('innovation') || 
        norm.includes('bondu') || 
        norm.includes('voca') || 
        norm.includes('zerocode') || 
        norm.includes('pengu');

      if (hasSpecificBrandKeywords) {
        // Boost non-group specific items if they match the query word
        if (!isGroup) {
          const matchSpecific = 
            (norm.includes('tech') && (titleLower.includes('tech') || titleLower.includes('pos') || titleLower.includes('velvii') || titleLower.includes('jeevita'))) ||
            (norm.includes('foundation') && titleLower.includes('foundation')) ||
            (norm.includes('times') && titleLower.includes('times')) ||
            ((norm.includes('club') || norm.includes('science') || norm.includes('innovation')) && (titleLower.includes('club') || titleLower.includes('science') || titleLower.includes('innovation'))) ||
            (norm.includes('bondu') && titleLower.includes('bondu')) ||
            (norm.includes('voca') && titleLower.includes('voca')) ||
            (norm.includes('zerocode') && titleLower.includes('zero')) ||
            (norm.includes('pengu') && titleLower.includes('pengu'));

          if (matchSpecific) {
            score += 150; // Give a massive boost to the specific sub-brand result!
          }
        } else {
          // If it is the general group page, penalize slightly to let the specific item float to the top
          score -= 30;
        }
      }

      return { item, score };
    });

    // Sort by descending score
    return scored.sort((a, b) => b.score - a.score).map(s => s.item);
  };

  const getFilteredImages = (q: string) => {
    const norm = q.toLowerCase().trim();
    if (!norm || norm === 'rizqara') return imageResults;
    let filtered = imageResults.filter(img => 
      img.title.toLowerCase().includes(norm) ||
      img.source.toLowerCase().includes(norm) ||
      img.keywords.some(k => k.toLowerCase().includes(norm))
    );
    if (filtered.length === 0) {
      const stopWords = ['app', 'the', 'and', 'for', 'web', 'link', 'click', 'show', 'of', 'in', 'on', 'with', 'a', 'to'];
      const queryTerms = norm.split(/\s+/).filter(word => word.length > 1 && !stopWords.includes(word));
      if (queryTerms.length > 0) {
        filtered = imageResults.filter(img => 
          queryTerms.some(word => 
            img.title.toLowerCase().includes(word) ||
            img.source.toLowerCase().includes(word) ||
            img.keywords.some(k => k.toLowerCase().includes(word))
          )
        );
      }
    }
    return filtered;
  };

  const getFilteredVideos = (q: string) => {
    const norm = q.toLowerCase().trim();
    if (!norm || norm === 'rizqara') return videoResults;
    let filtered = videoResults.filter(vid => 
      vid.title.toLowerCase().includes(norm) ||
      vid.channel.toLowerCase().includes(norm) ||
      vid.keywords.some(k => k.toLowerCase().includes(norm))
    );
    if (filtered.length === 0) {
      const stopWords = ['app', 'the', 'and', 'for', 'web', 'link', 'click', 'show', 'of', 'in', 'on', 'with', 'a', 'to'];
      const queryTerms = norm.split(/\s+/).filter(word => word.length > 1 && !stopWords.includes(word));
      if (queryTerms.length > 0) {
        filtered = videoResults.filter(vid => 
          queryTerms.some(word => 
            vid.title.toLowerCase().includes(word) ||
            vid.channel.toLowerCase().includes(word) ||
            vid.keywords.some(k => k.toLowerCase().includes(word))
          )
        );
      }
    }
    return filtered;
  };

  const getFilteredNews = (q: string) => {
    const norm = q.toLowerCase().trim();
    if (!norm || norm === 'rizqara') return newsResults;
    let filtered = newsResults.filter(n => 
      n.title.toLowerCase().includes(norm) ||
      n.desc.toLowerCase().includes(norm) ||
      n.keywords.some(k => k.toLowerCase().includes(norm))
    );
    if (filtered.length === 0) {
      const stopWords = ['app', 'the', 'and', 'for', 'web', 'link', 'click', 'show', 'of', 'in', 'on', 'with', 'a', 'to'];
      const queryTerms = norm.split(/\s+/).filter(word => word.length > 1 && !stopWords.includes(word));
      if (queryTerms.length > 0) {
        filtered = newsResults.filter(n => 
          queryTerms.some(word => 
            n.title.toLowerCase().includes(word) ||
            n.desc.toLowerCase().includes(word) ||
            n.keywords.some(k => k.toLowerCase().includes(word))
          )
        );
      }
    }
    return filtered;
  };

  const getItemLogo = (res: SearchResult): string => {
    const url = res.url.toLowerCase();
    const cat = res.category.toLowerCase();
    const title = res.title.toLowerCase();
    
    // First check: Specific social pages belonging to our divisions
    if (url.includes('facebook.com/rizqarahealthcare')) {
      return '/rizqarahealthcare.png';
    }
    if (url.includes('facebook.com/penguproject') || url.includes('instagram.com/project.pengu') || url.includes('tiktok.com/@pengu.project') || url.includes('pinterest.com/penguprojects')) {
      return '/pengu.png';
    }

    // Generic social media check
    if (url.includes('facebook.com')) {
      return 'https://cdn-icons-png.flaticon.com/512/124/124010.png';
    }
    if (url.includes('linkedin.com')) {
      return 'https://cdn-icons-png.flaticon.com/512/174/174857.png';
    }
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      return 'https://cdn-icons-png.flaticon.com/512/1384/1384060.png';
    }
    if (url.includes('instagram.com')) {
      return 'https://cdn-icons-png.flaticon.com/512/2111/2111463.png';
    }
    if (url.includes('twitter.com') || url.includes('x.com')) {
      return 'https://cdn-icons-png.flaticon.com/512/733/733579.png';
    }
    if (url.includes('medium.com')) {
      return 'https://cdn-icons-png.flaticon.com/512/5968/5968854.png';
    }
    if (url.includes('pinterest.com')) {
      return 'https://cdn-icons-png.flaticon.com/512/145/145808.png';
    }

    // Specific product/portfolio mappings
    if (url.includes('rsic') || url.includes('rsiclub') || title.includes('science and innovation') || title.includes('innovation club')) {
      return '/rizqaraclub.png';
    }
    if (url.includes('rizqaraextraction') || title.includes('extraction')) {
      return '/rizqara extraction.png';
    }
    if (url.includes('symbolsacademy') || title.includes('symbols academy')) {
      return '/symbolacademy.png';
    }
    if (url.includes('penguinc') || title.includes('pengu inc')) {
      return '/mainpengu.png';
    }
    if (url.includes('penguaii') || title.includes('pengu ai')) {
      return '/pengu.png';
    }
    if (url.includes('humanitypubliclibrary') || title.includes('humanity public')) {
      return '/Humanity Public Library.png';
    }
    if (url.includes('quekshield') || title.includes('quakeshield')) {
      return '/Quekshield.png';
    }
    if (url.includes('aurangzebsunnyy') || url.includes('aurangzebsunny.vercel.app')) {
      return url.includes('aurangzebsunnyy') ? '/aurangzeb.png' : '/aurangzebsunny.png';
    }
    if (url.includes('quickhire') || title.includes('quickhire')) {
      return '/QH.svg';
    }
    if (url.includes('technocareacademy') || title.includes('techno care')) {
      return '/technocareacademy.svg';
    }
    if (url.includes('lovedetox') || title.includes('lovedetox')) {
      return '/lovedetox.png';
    }
    if (url.includes('aurazecommerce') || title.includes('auraz')) {
      return '/aurazecommerce.svg';
    }
    if (url.includes('sunflix') || title.includes('sunflix')) {
      return '/sunflix.png';
    }
    if (url.includes('auramovies') || title.includes('aura movies')) {
      return '/auramovies.svg';
    }
    if (url.includes('drkhairulislam') || title.includes('dr khairul')) {
      return '/dhk.png';
    }
    if (url.includes('habibakhiry') || title.includes('habiba')) {
      return '/Hk.png';
    }
    if (url.includes('admissionbondu') || title.includes('bondu')) {
      return '/admission bondu.png';
    }
    if (url.includes('getprojects') || title.includes('getproject')) {
      return '/getproject.png';
    }
    if (url.includes('vocamessenger') || title.includes('voca')) {
      return '/voca messenger.png';
    }
    if (url.includes('zerocode') || title.includes('zero code')) {
      return '/zerocode.svg';
    }
    if (url.includes('jeevita') || title.includes('jeevita')) {
      return '/jeevita.jpeg';
    }
    if (url.includes('rizqarasolution') || title.includes('rizqara solution')) {
      return '/rizqarasolution.png';
    }
    if (url.includes('elevatecv') || title.includes('elevatecv')) {
      return '/elevatecv.png';
    }
    if (url.includes('velvii') || title.includes('velvii') || title.includes('velvi')) {
      return '/velvii.png';
    }

    if (url.includes('rizqara.tech') || cat.includes('tech')) {
      return '/rizqaratech.png';
    }
    if (url.includes('rizqarashop') || cat.includes('shop')) {
      return '/rizqarashop.png';
    }
    if (url.includes('rizqaraglobaleducation') || cat.includes('education') || cat.includes('global education')) {
      return '/rizqaraglobaledu.png';
    }
    if (url.includes('rizqararestaurant') || cat.includes('restaurant')) {
      return '/rizqararestaurant.png';
    }
    if (cat.includes('club') || cat.includes('science')) {
      return '/rizqaraclub.png';
    }
    if (url.includes('rizqarafoundation') || cat.includes('foundation')) {
      return '/rizqarafoundation.png';
    }
    if (url.includes('pengu') || cat.includes('pengu')) {
      return '/pengu.png';
    }
    
    // Default fallback to the main rizqara group logo
    return '/rizqara.png';
  };

  const getSocialLogo = (name: string): string => {
    const norm = name.toLowerCase();
    if (norm.includes('facebook')) {
      return 'https://cdn-icons-png.flaticon.com/512/124/124010.png';
    }
    if (norm.includes('linkedin')) {
      return 'https://cdn-icons-png.flaticon.com/512/174/174857.png';
    }
    if (norm.includes('youtube')) {
      return 'https://cdn-icons-png.flaticon.com/512/1384/1384060.png';
    }
    if (norm.includes('instagram')) {
      return 'https://cdn-icons-png.flaticon.com/512/2111/2111463.png';
    }
    if (norm.includes('twitter') || norm === 'x') {
      return 'https://cdn-icons-png.flaticon.com/512/733/733579.png';
    }
    if (norm.includes('medium')) {
      return 'https://cdn-icons-png.flaticon.com/512/5968/5968854.png';
    }
    if (norm.includes('pinterest')) {
      return 'https://cdn-icons-png.flaticon.com/512/145/145808.png';
    }
    if (norm.includes('github')) {
      return 'https://cdn-icons-png.flaticon.com/512/25/25231.png';
    }
    return '';
  };

  const getKnowledgeGraph = (q: string): KnowledgeGraph | null => {
    const norm = q.toLowerCase().trim();
    if (!norm) return null;

    if (norm.includes('jeevita') || norm.includes('prescription reader') || norm.includes('prescription reading')) {
      return knowledgeGraphs['jeevita'];
    }
    if (norm.includes('solution') || norm.includes('rizqara solution')) {
      return knowledgeGraphs['solution'];
    }
    if (norm.includes('elevatecv') || norm.includes('elevate cv') || norm.includes('ats optimizer') || (norm.includes('cv') && !norm.includes('pengu'))) {
      return knowledgeGraphs['elevatecv'];
    }
    if (norm.includes('velvii') || norm.includes('velvi') || norm.includes('dating app') || norm.includes('social matching')) {
      return knowledgeGraphs['velvii'];
    }
    
    if (norm === 'rizqara' || norm.includes('group') || norm === 'conglomerate') {
      return knowledgeGraphs['rizqara'];
    }
    if (norm.includes('healthcare') || norm.includes('medical') || norm.includes('health') || norm === 'doctor' || norm === 'clinic') {
      return knowledgeGraphs['healthcare'];
    }
    if (norm.includes('extraction') || norm.includes('scraper') || norm.includes('lead intelligence')) {
      return knowledgeGraphs['extraction'];
    }
    if (norm.includes('symbol') || norm.includes('semiotic') || norm.includes('cryptography')) {
      return knowledgeGraphs['symbols'];
    }
    if (norm.includes('penguinc') || norm === 'pengu inc' || norm === 'pengu software') {
      return knowledgeGraphs['penguinc'];
    }
    if (norm.includes('aurangzeb') || norm.includes('sunny') || norm === 'portfolio') {
      return knowledgeGraphs['sunny'];
    }
    if (norm.includes('techno care') || norm.includes('technocare')) {
      return knowledgeGraphs['technocare'];
    }
    if (norm.includes('restaurant') || norm.includes('food') || norm.includes('cafe')) {
      return knowledgeGraphs['restaurant'];
    }
    if (norm.includes('club') || norm.includes('rsic') || norm.includes('science') || norm.includes('innovation club')) {
      return knowledgeGraphs['club'];
    }
    if (norm.includes('foundation')) {
      return knowledgeGraphs['foundation'];
    }
    if (norm.includes('messenger') || norm.includes('voca')) {
      return knowledgeGraphs['voca'];
    }
    if (norm.includes('getproject') || norm.includes('crm') || norm.includes('get projects')) {
      return knowledgeGraphs['getproject'];
    }
    if (norm.includes('bondu') || norm.includes('admission bondu')) {
      return knowledgeGraphs['bondu'];
    }
    if (norm.includes('zero code') || norm.includes('academy') || norm.includes('zerocode')) {
      return knowledgeGraphs['zerocode'];
    }
    if (norm.includes('tech') || norm.includes('pos')) {
      return knowledgeGraphs['tech'];
    }
    if (norm.includes('edu') || norm.includes('global')) {
      return knowledgeGraphs['global'];
    }
    if (norm.includes('shop') || norm.includes('store') || norm.includes('merch') || norm.includes('pinterest')) {
      return knowledgeGraphs['shop'];
    }
    if (norm.includes('pengu')) {
      return knowledgeGraphs['pengu'];
    }
    
    // Default fallback to group info if "rizqara" keyword matches
    if (norm.includes('rizqara')) {
      return knowledgeGraphs['rizqara'];
    }
    return null;
  };

  const activeResults = getFilteredResults(searchQuery);
  const activeImages = getFilteredImages(searchQuery);
  const activeVideos = getFilteredVideos(searchQuery);
  const activeNews = getFilteredNews(searchQuery);
  const currentKG = getKnowledgeGraph(searchQuery);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#fff' }}>
      
      {/* ----------------------------------------------------
          RESULTS VIEW
          ---------------------------------------------------- */}
      {isSearched ? (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <header className="search-header-main-wrapper">
            <div className="search-results-header-container">
              {/* Mobile Left Settings Icon */}
              <div className="mobile-only-settings">
                <Link to="/settings" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'inherit' }}>
                  <Settings size={20} color="#5f6368" style={{ cursor: 'pointer' }} />
                </Link>
              </div>

              {/* Logo Wrapper */}
              <div className="search-logo-wrapper">
                <img 
                  src={logo} 
                  alt="Rizqara" 
                  onClick={() => {
                    setIsSearched(false);
                    setQuery('');
                    setSearchQuery('');
                  }}
                  style={{ width: '120px', cursor: 'pointer', objectFit: 'contain', display: 'block' }} 
                  fetchPriority="high"
                  decoding="async"
                />
              </div>

              {/* Active Search Pill */}
              <div className="search-input-wrapper" style={{ position: 'relative' }}>
                <form onSubmit={(e) => handleSearch(e)} style={{ display: 'flex', width: '100%' }}>
                  <div className="search-pill" style={{ 
                    height: '44px', 
                    boxShadow: '0 2px 5px 1px rgba(64,60,67,0.16)', 
                    borderColor: 'transparent',
                    width: '100%'
                  }}>
                    <input 
                      type="text" 
                      ref={inputRef}
                      value={query} 
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setShowSuggestions(true);
                      }}
                      onFocus={() => setShowSuggestions(true)}
                      onKeyDown={handleKeyDown}
                      style={{ flex: 1, border: 'none', fontSize: '16px', backgroundColor: 'transparent' }}
                    />
                    <div style={{ display: 'flex', gap: '15px', marginLeft: '10px', alignItems: 'center' }}>
                      {query && (
                        <X 
                          size={18} 
                          color="#70757a" 
                          style={{ cursor: 'pointer' }} 
                          onClick={() => {
                            setQuery('');
                            inputRef.current?.focus();
                          }} 
                        />
                      )}
                      <span style={{ width: '1px', height: '20px', backgroundColor: '#dfe1e5' }}></span>
                      <Mic size={18} color="var(--primary)" style={{ cursor: 'pointer' }} onClick={() => setIsListening(true)} />
                      <Camera size={18} color="var(--primary)" style={{ cursor: 'pointer' }} onClick={() => setIsLensOpen(true)} />
                      <Search size={18} color="var(--primary)" onClick={() => handleSearch()} style={{ cursor: 'pointer' }} />
                    </div>
                  </div>
                </form>

                {/* Suggestions dropdown in results header */}
                <AnimatePresence>
                  {showSuggestions && suggestions.length > 0 && (
                    <motion.div 
                      ref={suggestionsRef}
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      style={{
                        position: 'absolute',
                        top: '48px',
                        left: 0,
                        right: 0,
                        backgroundColor: 'white',
                        borderRadius: '0 0 24px 24px',
                        boxShadow: '0 4px 6px rgba(32,33,36,0.15)',
                        border: '1px solid #dfe1e5',
                        borderTop: 'none',
                        zIndex: 999,
                        overflow: 'hidden',
                        paddingBottom: '10px'
                      }}
                    >
                      {suggestions.map((suggestion, idx) => (
                        <div 
                          key={idx}
                          onClick={() => {
                            setQuery(suggestion);
                            handleSearch(undefined, suggestion);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '10px 16px',
                            cursor: 'pointer',
                            fontSize: '15px',
                            color: '#202124'
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f1f3f4')}
                          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                        >
                          <Search size={16} color="#9aa0a6" />
                          <span>{suggestion}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Action Buttons */}
              <div className="search-actions-wrapper">
                <div className="desktop-only-settings">
                  <Link to="/settings" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'inherit' }}>
                    <Settings size={20} color="#5f6368" style={{ cursor: 'pointer' }} />
                  </Link>
                </div>
                <AppsMenu />
                <ProfileMenu />
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="search-results-tabs-container">
              <div 
                onClick={() => setActiveTab('All')}
                style={{ 
                  color: activeTab === 'All' ? 'var(--primary)' : '#5f6368', 
                  borderBottom: activeTab === 'All' ? '3px solid var(--primary)' : '3px solid transparent', 
                  paddingBottom: '10px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  fontWeight: activeTab === 'All' ? '600' : '400',
                  cursor: 'pointer'
                }}
              >
                <Search size={16} /> All
              </div>
              <div 
                onClick={() => setActiveTab('Images')}
                style={{ 
                  color: activeTab === 'Images' ? 'var(--primary)' : '#5f6368', 
                  borderBottom: activeTab === 'Images' ? '3px solid var(--primary)' : '3px solid transparent', 
                  paddingBottom: '10px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  fontWeight: activeTab === 'Images' ? '600' : '400',
                  cursor: 'pointer'
                }}
              >
                <Image size={16} /> Images
              </div>
              <div 
                onClick={() => setActiveTab('Videos')}
                style={{ 
                  color: activeTab === 'Videos' ? 'var(--primary)' : '#5f6368', 
                  borderBottom: activeTab === 'Videos' ? '3px solid var(--primary)' : '3px solid transparent', 
                  paddingBottom: '10px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  fontWeight: activeTab === 'Videos' ? '600' : '400',
                  cursor: 'pointer'
                }}
              >
                <Play size={16} /> Videos
              </div>
              <div 
                onClick={() => setActiveTab('News')}
                style={{ 
                  color: activeTab === 'News' ? 'var(--primary)' : '#5f6368', 
                  borderBottom: activeTab === 'News' ? '3px solid var(--primary)' : '3px solid transparent', 
                  paddingBottom: '10px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  fontWeight: activeTab === 'News' ? '600' : '400',
                  cursor: 'pointer'
                }}
              >
                <Newspaper size={16} /> News
              </div>
              <Link to="/maps" style={{ paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px', color: '#5f6368', textDecoration: 'none' }}>
                <MapIcon size={16} /> Maps
              </Link>
            </div>
          </header>

          {/* Results Area */}
          <main className="search-results-main-area">
            
            {/* ------------------ TAB: ALL (WEB RESULTS) ------------------ */}
            {activeTab === 'All' && (
              <div style={{ flex: 1, maxWidth: '652px', minWidth: '0', width: '100%' }}>
                <div style={{ color: '#70757a', fontSize: '14px', marginBottom: '24px' }}>
                  About {searchCount} results ({searchTime} seconds) 
                </div>

                {activeResults.length > 0 ? (
                  activeResults.map((res, i) => (
                    <motion.div 
                      key={res.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(i * 0.08, 0.4) }}
                      style={{ marginBottom: '36px' }}
                    >
                      {/* Breadcrumb */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#202124', marginBottom: '4px' }}>
                        {/* Brand Logo Favicon */}
                        <div style={{ 
                          width: '26px', 
                          height: '26px', 
                          borderRadius: '50%', 
                          backgroundColor: '#f8f9fa', 
                          border: '1px solid #dadce0', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          overflow: 'hidden',
                          boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                          flexShrink: 0
                        }}>
                          <img 
                            src={getItemLogo(res)} 
                            alt="" 
                            style={{ width: '18px', height: '18px', objectFit: 'contain' }} 
                            onError={(e) => { e.currentTarget.src = '/rizqara.png'; }}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>

                        <span style={{ backgroundColor: '#f1f3f4', padding: '4px 8px', borderRadius: '12px', fontSize: '11px', color: 'var(--primary)', fontWeight: 'bold' }}>
                          {res.category}
                        </span>
                        <span style={{ color: '#4d5156' }}>{res.breadcrumb}</span>
                      </div>

                      {/* Main Title Link */}
                      <a 
                        href={res.url} 
                        target="_blank" 
                        rel="noreferrer" 
                        style={{ 
                          fontSize: '20px', 
                          color: 'var(--primary)', // Customized hybrid look (using Maroon)
                          textDecoration: 'none', 
                          display: 'inline-block', 
                          marginBottom: '4px',
                          fontWeight: '500'
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                        onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
                      >
                        {res.title}
                      </a>

                      {/* Description */}
                      <div style={{ fontSize: '14px', color: '#4d5156', lineHeight: '1.58', marginBottom: res.sitelinks ? '12px' : '0' }}>
                        {res.desc}
                      </div>

                      {/* Sitelinks (Google Style) */}
                      {res.sitelinks && (
                        <div style={{ 
                          display: 'grid', 
                          gridTemplateColumns: 'repeat(2, 1fr)', 
                          gap: '16px 24px', 
                          paddingLeft: '16px',
                          borderLeft: '2px solid #f1f3f4',
                          marginTop: '12px'
                        }}>
                          {res.sitelinks.map((site, sIdx) => (
                            <div key={sIdx}>
                              <a 
                                href={site.url}
                                target="_blank"
                                rel="noreferrer"
                                style={{ fontSize: '14px', color: 'var(--primary)', textDecoration: 'none', fontWeight: '500' }}
                                onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                                onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
                              >
                                {site.title}
                              </a>
                              <div style={{ fontSize: '12px', color: '#5f6368', marginTop: '2px', lineHeight: '1.4' }}>
                                {site.desc}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ))
                ) : (
                  <div style={{ padding: '40px 0', color: '#70757a' }}>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>No matches found for "{searchQuery}"</div>
                    <p>Suggestions:</p>
                    <ul style={{ paddingLeft: '20px', marginTop: '8px', lineHeight: '1.6' }}>
                      <li>Make sure all words are spelled correctly.</li>
                      <li>Try different keywords.</li>
                      <li>Try more general keywords like "Rizqara" or "Tech".</li>
                    </ul>
                  </div>
                )}

                {/* ------------------ PEOPLE ALSO ASK SECTION ------------------ */}
                <div style={{ 
                  marginTop: '40px', 
                  marginBottom: '40px',
                  border: '1px solid #dfe1e5', 
                  borderRadius: '8px', 
                  overflow: 'hidden' 
                }}>
                  <div style={{ 
                    padding: '16px 20px', 
                    fontSize: '18px', 
                    fontWeight: '400', 
                    borderBottom: '1px solid #dfe1e5',
                    backgroundColor: '#fafafa',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <Info size={18} color="var(--primary)" />
                    People also ask
                  </div>
                  {peopleAlsoAsk.map((item, idx) => {
                    const isExpanded = expandedPAA === idx;
                    return (
                      <div key={idx} style={{ borderBottom: idx === peopleAlsoAsk.length - 1 ? 'none' : '1px solid #dfe1e5' }}>
                        <div 
                          onClick={() => setExpandedPAA(isExpanded ? null : idx)}
                          style={{ 
                            padding: '16px 20px', 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'center',
                            cursor: 'pointer',
                            backgroundColor: 'white'
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f8f9fa')}
                          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'white')}
                        >
                          <span style={{ fontSize: '15px', color: '#202124' }}>{item.question}</span>
                          {isExpanded ? <ChevronUp size={18} color="#70757a" /> : <ChevronDown size={18} color="#70757a" />}
                        </div>
                        
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              style={{ overflow: 'hidden', backgroundColor: '#fcfcfc', borderTop: '1px solid #f1f3f4' }}
                            >
                              <div style={{ padding: '20px', fontSize: '14.5px', color: '#3c4043', lineHeight: '1.6' }}>
                                <p style={{ marginBottom: '12px' }}>{item.answer}</p>
                                <a 
                                  href={item.linkUrl} 
                                  target="_blank" 
                                  rel="noreferrer"
                                  style={{ 
                                    color: 'var(--primary)', 
                                    fontWeight: '500', 
                                    textDecoration: 'none',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '4px'
                                  }}
                                  onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                                  onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
                                >
                                  {item.linkTitle} <ArrowRight size={14} />
                                </a>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

                {/* ------------------ RELATED SEARCHES ------------------ */}
                <div style={{ marginTop: '50px', marginBottom: '30px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '400', marginBottom: '20px', color: '#202124' }}>Related searches</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
                    {relatedSearches.map((term, idx) => (
                      <div 
                        key={idx}
                        onClick={() => handleSearch(undefined, term)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '12px 16px',
                          backgroundColor: '#f1f3f4',
                          borderRadius: '24px',
                          cursor: 'pointer',
                          fontSize: '14px',
                          color: '#202124',
                          transition: 'background 0.2s'
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#e8eaed')}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#f1f3f4')}
                      >
                        <Search size={16} color="#5f6368" />
                        <span style={{ fontWeight: '500' }}>{term}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* ------------------ TAB: IMAGES ------------------ */}
            {activeTab === 'Images' && (
              <div style={{ width: '100%' }}>
                <div style={{ color: '#70757a', fontSize: '14px', marginBottom: '20px' }}>
                  Showing {activeImages.length} premium images for "{searchQuery}"
                </div>
                
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', 
                  gap: '24px',
                  width: '100%'
                }}>
                  {activeImages.map((img, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: Math.min(i * 0.05, 0.3) }}
                      whileHover={{ y: -4 }}
                      onClick={() => setSelectedImage(img)}
                      style={{ 
                        borderRadius: '12px', 
                        overflow: 'hidden', 
                        boxShadow: '0 4px 12px rgba(0,0,0,0.06)', 
                        cursor: 'pointer', 
                        backgroundColor: 'white',
                        border: '1px solid #f1f3f4'
                      }}
                    >
                      <div style={{ position: 'relative', height: '170px', overflow: 'hidden' }}>
                        <img 
                          src={img.url} 
                          alt={img.title} 
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                          loading="lazy"
                          decoding="async"
                        />
                        <div style={{ 
                          position: 'absolute', 
                          top: '10px', 
                          left: '10px', 
                          backgroundColor: 'rgba(0,0,0,0.6)', 
                          color: 'white', 
                          padding: '3px 8px', 
                          borderRadius: '4px',
                          fontSize: '11px',
                          fontWeight: 'bold'
                        }}>
                          {img.source}
                        </div>
                      </div>
                      <div style={{ padding: '12px', fontSize: '13px', color: '#202124', fontWeight: '500', lineHeight: '1.4' }}>
                        {img.title}
                        <div style={{ fontSize: '11px', color: '#70757a', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '3px' }}>
                          <Globe size={10} /> {img.sourceUrl.replace('https://', '').replace('/', '')}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* ------------------ TAB: VIDEOS ------------------ */}
            {activeTab === 'Videos' && (
              <div style={{ width: '100%', maxWidth: '800px' }}>
                <div style={{ color: '#70757a', fontSize: '14px', marginBottom: '20px' }}>
                  About {activeVideos.length} video results for "{searchQuery}"
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {activeVideos.map((vid, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      onClick={() => setPlayingVideo(vid)}
                      className="video-result-item"
                      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)')}
                      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
                    >
                      <div className="video-thumbnail-container">
                        <img src={vid.thumbnail} alt={vid.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{ 
                          position: 'absolute', 
                          bottom: '6px', 
                          right: '6px', 
                          backgroundColor: 'rgba(0,0,0,0.8)', 
                          color: 'white', 
                          padding: '2px 6px', 
                          borderRadius: '4px',
                          fontSize: '11px',
                          fontWeight: 'bold'
                        }}>
                          {vid.duration}
                        </div>
                        <div style={{ 
                          position: 'absolute', 
                          inset: 0, 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          backgroundColor: 'rgba(0,0,0,0.2)' 
                        }}>
                          <PlayCircle size={40} color="white" style={{ opacity: 0.9 }} />
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <h4 style={{ fontSize: '17px', color: 'var(--primary)', fontWeight: '500', marginBottom: '6px' }}>{vid.title}</h4>
                        <div style={{ fontSize: '13px', color: '#5f6368', marginBottom: '4px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{vid.channel}</span>
                          <span>•</span>
                          <span>{vid.views}</span>
                          <span>•</span>
                          <span>{vid.uploadedAt}</span>
                        </div>
                        <p style={{ fontSize: '13px', color: '#70757a', lineHeight: '1.4' }}>
                          Watch this official guide and tutorial video provided by the {vid.channel} production crew on YouTube.
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* ------------------ TAB: NEWS ------------------ */}
            {activeTab === 'News' && (
              <div style={{ width: '100%', maxWidth: '750px' }}>
                <div style={{ color: '#70757a', fontSize: '14px', marginBottom: '20px' }}>
                  About {activeNews.length} articles on "{searchQuery}"
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  {activeNews.map((news, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="news-result-item"
                    >
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#5f6368', marginBottom: '6px' }}>
                          <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{news.source}</span>
                          <span>•</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} /> {news.time}</span>
                        </div>
                        
                        <a 
                          href={news.url} 
                          target="_blank" 
                          rel="noreferrer"
                          style={{ fontSize: '18px', color: 'var(--primary)', fontWeight: '500', display: 'block', marginBottom: '6px', textDecoration: 'none' }}
                          onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                          onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
                        >
                          {news.title}
                        </a>
                        <p style={{ fontSize: '14px', color: '#4d5156', lineHeight: '1.5' }}>{news.desc}</p>
                      </div>

                      <div className="news-thumbnail-container">
                        <img src={news.thumbnail} alt={news.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* ------------------ KNOWLEDGE GRAPH SIDEBAR ------------------ */}
            {activeTab === 'All' && currentKG && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="search-results-knowledge-card"
              >
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div>
                    <h2 style={{ fontSize: '26px', fontWeight: '400', color: '#202124', letterSpacing: '-0.5px' }}>{currentKG.title}</h2>
                    <div style={{ fontSize: '14px', color: '#70757a', marginTop: '2px' }}>{currentKG.subtitle}</div>
                  </div>
                  <img 
                    src={currentKG.logo} 
                    alt={currentKG.title} 
                    style={{ width: '56px', height: '56px', objectFit: 'contain', borderRadius: '8px', border: '1px solid #f1f3f4', padding: '4px' }} 
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>

                <div style={{ height: '1px', backgroundColor: '#dfe1e5', marginBottom: '16px' }}></div>

                {/* Description */}
                <p style={{ fontSize: '14px', color: '#3c4043', lineHeight: '1.58', marginBottom: '20px' }}>
                  {currentKG.desc}
                </p>

                {/* Details Attributes */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
                  {currentKG.attributes.map((attr, index) => (
                    <div key={index} style={{ fontSize: '13.5px', lineHeight: '1.4' }}>
                      <strong style={{ color: '#202124', fontWeight: '600' }}>{attr.label}: </strong>
                      <span style={{ color: '#4d5156' }}>{attr.value}</span>
                    </div>
                  ))}
                </div>

                <div style={{ height: '1px', backgroundColor: '#dfe1e5', marginBottom: '16px' }}></div>

                {/* Social Channels */}
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#202124', marginBottom: '12px' }}>Official Profiles</h4>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {currentKG.socials.map((social, idx) => (
                    <a
                      key={idx}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        padding: '6px 12px',
                        backgroundColor: '#f8f9fa',
                        border: '1px solid #dadce0',
                        borderRadius: '16px',
                        fontSize: '12px',
                        color: 'var(--primary)',
                        fontWeight: '500',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        textDecoration: 'none'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#f1f3f4';
                        e.currentTarget.style.borderColor = 'var(--primary)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#f8f9fa';
                        e.currentTarget.style.borderColor = '#dadce0';
                      }}
                    >
                      {getSocialLogo(social.name) ? (
                        <img 
                          src={getSocialLogo(social.name)} 
                          alt="" 
                          style={{ width: '14px', height: '14px', objectFit: 'contain' }} 
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <Link2 size={12} />
                      )}
                      <span>{social.name}</span>
                    </a>
                  ))}
                </div>
              </motion.div>
            )}

          </main>

          {/* Results Footer */}
          <footer style={{ backgroundColor: '#f2f2f2', borderTop: '1px solid #dadce0', marginTop: 'auto' }}>
            <div className="search-results-footer-section" style={{ borderBottom: '1px solid #dadce0' }}>
              Bangladesh • Based on your past activity - Update location
            </div>
            <div className="search-results-footer-links">
              <Link to="/help" style={{ color: '#70757a' }}>Help</Link>
              <Link to="/feedback" style={{ color: '#70757a' }}>Send feedback</Link>
              <Link to="/privacy" style={{ color: '#70757a' }}>Privacy</Link>
              <Link to="/terms" style={{ color: '#70757a' }}>Terms</Link>
            </div>
          </footer>
        </div>
      ) : (
        
        // ----------------------------------------------------
        // HOME / LANDING VIEW
        // ----------------------------------------------------
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', justifyContent: 'space-between' }}>
          {/* Home Header */}
          <header style={{ 
            display: 'flex', 
            justifyContent: 'flex-end', 
            alignItems: 'center', 
            padding: '16px 24px',
            gap: '18px'
          }}>
            <Link 
              to="/mail" 
              style={{ fontSize: '13px', color: 'rgba(0,0,0,0.87)', textDecoration: 'none', fontWeight: '500' }} 
              onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')} 
              onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
            >
              Rmail
            </Link>
            <div 
              onClick={() => {
                setActiveTab('Images');
                setSearchQuery('Rizqara');
                setIsSearched(true);
              }}
              style={{ fontSize: '13px', color: 'rgba(0,0,0,0.87)', textDecoration: 'none', cursor: 'pointer', fontWeight: '500' }} 
              onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')} 
              onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
            >
              Images
            </div>
            <AppsMenu />
            <ProfileMenu />
          </header>

          {/* Home Main Content */}
          <main style={{ 
            flex: 1, 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            paddingBottom: '120px',
            paddingLeft: '20px',
            paddingRight: '20px'
          }}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <img 
                src={logo} 
                alt="Rizqara" 
                style={{ width: '320px', marginBottom: '20px', objectFit: 'contain' }} 
                fetchPriority="high"
                decoding="async"
              />

              <div style={{ width: '100%', maxWidth: '584px', position: 'relative' }}>
                <form onSubmit={(e) => handleSearch(e)} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div className="search-pill" style={{ position: 'relative' }}>
                    <Search size={20} color="#9aa0a6" style={{ marginRight: '10px' }} />
                    <input 
                      type="text"
                      ref={inputRef}
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setShowSuggestions(true);
                      }}
                      onFocus={() => setShowSuggestions(true)}
                      onKeyDown={handleKeyDown}
                      autoFocus
                      style={{
                        flex: 1,
                        border: 'none',
                        fontSize: '16px',
                        backgroundColor: 'transparent'
                      }}
                    />
                    <div style={{ display: 'flex', gap: '15px', marginLeft: '10px', alignItems: 'center' }}>
                      {query && (
                        <X 
                          size={18} 
                          color="#70757a" 
                          style={{ cursor: 'pointer' }} 
                          onClick={() => {
                            setQuery('');
                            inputRef.current?.focus();
                          }} 
                        />
                      )}
                      <Mic size={20} color="var(--primary)" style={{ cursor: 'pointer' }} onClick={() => setIsListening(true)} />
                      <Camera size={20} color="var(--primary)" style={{ cursor: 'pointer' }} onClick={() => setIsLensOpen(true)} />
                    </div>
                  </div>

                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    marginTop: '25px', 
                    gap: '12px' 
                  }}>
                    <button type="submit" className="google-button" style={{ fontWeight: '500' }}>Rizqara Search</button>
                    <button 
                      type="button" 
                      className="google-button" 
                      style={{ fontWeight: '500' }}
                      onClick={() => handleSearch(undefined, 'Rizqara Tech')}
                    >
                      I'm Feeling Lucky
                    </button>
                  </div>
                </form>

                {/* Autocomplete suggestion dropdown in home */}
                <AnimatePresence>
                  {showSuggestions && suggestions.length > 0 && (
                    <motion.div 
                      ref={suggestionsRef}
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      style={{
                        position: 'absolute',
                        top: '48px',
                        left: 0,
                        right: 0,
                        backgroundColor: 'white',
                        borderRadius: '0 0 24px 24px',
                        boxShadow: '0 4px 6px rgba(32,33,36,0.15)',
                        border: '1px solid #dfe1e5',
                        borderTop: 'none',
                        zIndex: 999,
                        overflow: 'hidden',
                        paddingBottom: '10px'
                      }}
                    >
                      {suggestions.map((suggestion, idx) => (
                        <div 
                          key={idx}
                          onClick={() => {
                            setQuery(suggestion);
                            handleSearch(undefined, suggestion);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 18px',
                            cursor: 'pointer',
                            fontSize: '15px',
                            color: '#202124',
                            textAlign: 'left'
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f1f3f4')}
                          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                        >
                          <Search size={16} color="#9aa0a6" />
                          <span>{suggestion}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div style={{ marginTop: '28px', fontSize: '13px', color: '#3c4043' }}>
                Rizqara offered in: 
                <a href="#" style={{ color: 'var(--primary)', marginLeft: '8px', fontWeight: '500' }}>English</a> 
                <a href="#" style={{ color: 'var(--primary)', marginLeft: '10px', fontWeight: '500' }}>বাংলা</a>
                <a href="#" style={{ color: 'var(--primary)', marginLeft: '10px', fontWeight: '500' }}>हिन्दी</a>
              </div>
            </motion.div>
          </main>

          {/* Home Footer */}
          <footer style={{ 
            backgroundColor: '#f2f2f2', 
            color: '#70757a',
            fontSize: '14px'
          }}>
            <div style={{ padding: '15px 30px', borderBottom: '1px solid #dadce0' }}>
              Bangladesh
            </div>
            <div style={{ 
              padding: '15px 30px', 
              display: 'flex', 
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '15px'
            }}>
              <div style={{ display: 'flex', gap: '25px' }}>
                <Link to="/about" style={{ color: '#70757a' }}>About</Link>
                <Link to="/advertising" style={{ color: '#70757a' }}>Advertising</Link>
                <Link to="/business" style={{ color: '#70757a' }}>Business</Link>
                <Link to="/how-search-works" style={{ color: '#70757a' }}>How Search works</Link>
              </div>
              <div style={{ display: 'flex', gap: '25px' }}>
                <Link to="/privacy" style={{ color: '#70757a' }}>Privacy</Link>
                <Link to="/terms" style={{ color: '#70757a' }}>Terms</Link>
                <Link to="/settings" style={{ color: '#70757a' }}>Settings</Link>
              </div>
            </div>
          </footer>
        </div>
      )}

      {/* ----------------------------------------------------
          VOICE SEARCH OVERLAY
          ---------------------------------------------------- */}
      <AnimatePresence>
        {isListening && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'white',
              zIndex: 1000,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px'
            }}
          >
            <button 
              onClick={() => setIsListening(false)}
              style={{ position: 'absolute', top: '30px', right: '30px', padding: '10px' }}
            >
              <X size={32} color="#5f6368" />
            </button>
            <h1 style={{ fontSize: '32px', color: '#5f6368', marginBottom: '80px', fontWeight: '400' }}>Speak now</h1>
            <div style={{ position: 'relative' }}>
              <motion.div
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                style={{
                  position: 'absolute',
                  inset: -20,
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary)',
                  opacity: 0.1
                }}
              />
              <div style={{ 
                width: '100px', 
                height: '100px', 
                borderRadius: '50%', 
                backgroundColor: 'var(--primary)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
              }}>
                <Mic size={48} color="white" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ----------------------------------------------------
          LENS OVERLAY
          ---------------------------------------------------- */}
      <AnimatePresence>
        {isLensOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.6)',
              zIndex: 1000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px'
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              style={{
                width: '100%',
                maxWidth: '600px',
                backgroundColor: 'white',
                borderRadius: '24px',
                padding: '40px',
                position: 'relative',
                textAlign: 'center'
              }}
            >
              <button 
                onClick={() => setIsLensOpen(false)}
                style={{ position: 'absolute', top: '20px', right: '20px' }}
              ><X size={24} color="#5f6368" /></button>
              
              <h2 style={{ fontSize: '24px', marginBottom: '20px', fontWeight: '400', color: '#202124' }}>Search any image with Rizqara Lens</h2>
              
              <div style={{ 
                border: '2px dashed #dadce0', 
                borderRadius: '12px', 
                padding: '60px 20px',
                backgroundColor: '#f8f9fa',
                cursor: 'pointer',
                marginBottom: '20px'
              }}>
                <div style={{ marginBottom: '15px' }}><Upload size={48} color="var(--primary)" style={{ margin: '0 auto' }} /></div>
                <p style={{ fontSize: '16px', color: '#3c4043' }}>Drag an image here or <span style={{ color: 'var(--primary)', fontWeight: '500' }}>upload a file</span></p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
                <div style={{ flex: 1, height: '1px', backgroundColor: '#dadce0' }}></div>
                <span style={{ color: '#70757a', fontSize: '14px' }}>OR</span>
                <div style={{ flex: 1, height: '1px', backgroundColor: '#dadce0' }}></div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <input 
                  type="text" 
                  placeholder="Paste image link" 
                  style={{ flex: 1, padding: '12px 20px', borderRadius: '24px', border: '1px solid #dadce0', fontSize: '16px' }}
                />
                <button 
                  className="primary-button" 
                  style={{ 
                    padding: '0 30px',
                    backgroundColor: 'var(--primary)',
                    color: 'white',
                    borderRadius: '24px',
                    fontWeight: '500',
                    fontSize: '15px'
                  }}
                  onClick={() => {
                    setIsLensOpen(false);
                    setSearchQuery('Smart POS');
                    setIsSearched(true);
                  }}
                >
                  Search
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ----------------------------------------------------
          PREMIUM INTERACTIVE LIGHTBOX FOR IMAGES
          ---------------------------------------------------- */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.9)',
              zIndex: 2000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px'
            }}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: 'white',
                borderRadius: '16px',
                overflow: 'hidden',
                maxWidth: '900px',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                boxShadow: '0 24px 64px rgba(0,0,0,0.24)'
              }}
            >
              <button 
                onClick={() => setSelectedImage(null)}
                style={{ 
                  position: 'absolute', 
                  top: '16px', 
                  right: '16px', 
                  backgroundColor: 'rgba(0,0,0,0.5)', 
                  borderRadius: '50%',
                  padding: '6px',
                  color: 'white',
                  zIndex: 10
                }}
              >
                <X size={20} />
              </button>

              <div style={{ height: '480px', backgroundColor: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img 
                  src={selectedImage.url} 
                  alt={selectedImage.title} 
                  style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                  decoding="async"
                />
              </div>

              <div style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '500', color: '#202124', marginBottom: '6px' }}>{selectedImage.title}</h3>
                  <div style={{ fontSize: '13px', color: '#5f6368', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>Source: <strong>{selectedImage.source}</strong></span>
                    <span>•</span>
                    <a href={selectedImage.sourceUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', fontWeight: '500', textDecoration: 'none' }}>
                      Visit Webpage
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(selectedImage.url);
                      alert('Image URL copied to clipboard!');
                    }}
                    style={{ 
                      border: '1px solid #dadce0', 
                      padding: '10px 18px', 
                      borderRadius: '20px', 
                      fontSize: '13.5px', 
                      fontWeight: '500', 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '6px',
                      backgroundColor: 'white'
                    }}
                  >
                    <Share2 size={14} /> Share Link
                  </button>
                  
                  <a 
                    href={selectedImage.sourceUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    style={{ 
                      backgroundColor: 'var(--primary)', 
                      color: 'white', 
                      padding: '10px 22px', 
                      borderRadius: '20px', 
                      fontSize: '13.5px', 
                      fontWeight: '500',
                      textDecoration: 'none' 
                    }}
                  >
                    Visit Page
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ----------------------------------------------------
          PREMIUM VIDEO PLAYER MODAL
          ---------------------------------------------------- */}
      <AnimatePresence>
        {playingVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPlayingVideo(null)}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.85)',
              zIndex: 2000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px'
            }}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: '#1c1b1b',
                color: 'white',
                borderRadius: '16px',
                overflow: 'hidden',
                maxWidth: '850px',
                width: '100%',
                position: 'relative',
                boxShadow: '0 24px 64px rgba(0,0,0,0.3)'
              }}
            >
              <button 
                onClick={() => setPlayingVideo(null)}
                style={{ 
                  position: 'absolute', 
                  top: '16px', 
                  right: '16px', 
                  backgroundColor: 'rgba(0,0,0,0.6)', 
                  borderRadius: '50%',
                  padding: '6px',
                  color: 'white',
                  zIndex: 10
                }}
              >
                <X size={20} />
              </button>

              {/* Simulated high-fidelity video screen */}
              <div style={{ position: 'relative', height: '450px', backgroundColor: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={playingVideo.thumbnail} alt={playingVideo.title} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.4) blur(1px)' }} />
                
                <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', color: 'white', textAlign: 'center', padding: '20px' }}>
                  <motion.div 
                    animate={{ scale: [1, 1.1, 1] }} 
                    transition={{ repeat: Infinity, duration: 2 }}
                    style={{ backgroundColor: 'red', borderRadius: '50%', padding: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <Play size={36} color="white" fill="white" />
                  </motion.div>
                  <p style={{ fontSize: '18px', fontWeight: '500', maxWidth: '500px' }}>Simulating Stream: "{playingVideo.title}"</p>
                  <p style={{ fontSize: '13px', color: '#ccc' }}>Redirecting live to YouTube channel: {playingVideo.channel}</p>
                </div>
              </div>

              <div style={{ padding: '24px', backgroundColor: 'white', color: '#202124' }}>
                <h3 style={{ fontSize: '19px', fontWeight: '500', marginBottom: '8px', color: 'var(--primary)' }}>{playingVideo.title}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <span style={{ fontSize: '13.5px', color: '#5f6368' }}>
                    Publisher: <strong>{playingVideo.channel}</strong> • {playingVideo.views} • {playingVideo.uploadedAt}
                  </span>
                  
                  <a 
                    href={playingVideo.url} 
                    target="_blank" 
                    rel="noreferrer"
                    style={{
                      backgroundColor: '#ff0000',
                      color: 'white',
                      padding: '10px 24px',
                      borderRadius: '20px',
                      fontSize: '13.5px',
                      fontWeight: 'bold',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <Play size={14} fill="white" /> Watch on YouTube
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default SearchPage;
