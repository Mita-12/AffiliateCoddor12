import React, { useState } from 'react';
import { FiSave, FiUpload, FiAlertCircle, FiCheckCircle, FiInfo, FiX, FiChevronDown, FiMenu, FiX as FiClose, FiEdit, FiPlus, FiTrash, FiRefreshCw } from 'react-icons/fi';
import Sidebar from '../Affiliate/Sidebar';

const SettingCard = ({ title, description, isOpen, onToggle, children }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex justify-between items-center text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
      >
        <div>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">{title}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{description}</p>
        </div>
        <FiChevronDown
          className={`text-gray-500 dark:text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      {isOpen && <div className="px-6 pb-6 space-y-4">{children}</div>}
    </div>
  );
};

const InputField = ({
  label,
  name,
  type = 'text',
  placeholder = '',
  value = '',
  onChange,
  error = null,
  description = null,
  required = false,
  maxLength = null,
  accept = null,
}) => {
  const handleChange = (e) => {
    if (type === 'file') {
      onChange({ target: { name, value: e.target.files[0] } });
    } else {
      onChange(e);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea
          name={name}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          rows={3}
          maxLength={maxLength}
          className={`block w-full px-3 py-2 border ${error ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white`}
        />
      ) : type === 'file' ? (
        <div className="flex items-center">
          <label className="flex flex-col items-center px-4 py-2 bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-300 rounded-lg border border-gray-300 dark:border-gray-600 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-600">
            <FiUpload className="mr-2" />
            <span className="text-sm">Choose File</span>
            <input
              type="file"
              name={name}
              onChange={handleChange}
              accept={accept}
              className="hidden"
            />
          </label>
          {value && (
            <span className="ml-3 text-sm text-gray-700 dark:text-gray-300">
              {value.name || value}
            </span>
          )}
        </div>
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className={`block w-full px-3 py-2 border ${error ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white`}
        />
      )}
      {description && (
        <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
          <FiInfo className="mr-1" /> {description}
        </p>
      )}
      {error && (
        <p className="text-xs text-red-500 flex items-center">
          <FiAlertCircle className="mr-1" /> {error}
        </p>
      )}
      {maxLength && type === 'textarea' && (
        <p className="text-xs text-gray-500 dark:text-gray-400 text-right">
          {value.length}/{maxLength} characters
        </p>
      )}
    </div>
  );
};

const ToggleSwitch = ({ label, checked, onChange, description }) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center">
        <button
          type="button"
          className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
            checked ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-600'
          }`}
          role="switch"
          aria-checked={checked}
          onClick={() => onChange(!checked)}
        >
          <span
            aria-hidden="true"
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
              checked ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
        <span className="ml-3 text-sm">
          <span className="font-medium text-gray-900 dark:text-white">{label}</span>
        </span>
      </div>
      {description && (
        <p className="text-xs text-gray-500 dark:text-gray-400">
          <FiInfo className="mr-1 inline" /> {description}
        </p>
      )}
    </div>
  );
};

const SEOPageEditor = ({ page, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    title: page?.title || '',
    description: page?.description || '',
    keywords: page?.keywords || '',
    slug: page?.slug || '',
    canonicalUrl: page?.canonicalUrl || '',
    metaImage: page?.metaImage || null,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({ ...prev, metaImage: e.target.files[0] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.slug.trim()) newErrors.slug = 'Slug is required';
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSave({
        ...page,
        ...formData,
        metaImage: formData.metaImage instanceof File ? URL.createObjectURL(formData.metaImage) : formData.metaImage
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
              {page ? 'Edit Page SEO' : 'Add New Page'}
            </h3>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
              <FiX size={24} />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <InputField
              label="Page Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              error={errors.title}
              required
            />
            
            <InputField
              label="Slug"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              error={errors.slug}
              description="The URL path for this page"
              required
            />
            
            <InputField
              label="Meta Description"
              name="description"
              type="textarea"
              value={formData.description}
              onChange={handleChange}
              maxLength={160}
              description="Recommended length: 150-160 characters"
            />
            
            <InputField
              label="Keywords"
              name="keywords"
              value={formData.keywords}
              onChange={handleChange}
              description="Comma-separated list of keywords"
            />
            
            <InputField
              label="Canonical URL"
              name="canonicalUrl"
              value={formData.canonicalUrl}
              onChange={handleChange}
              description="The canonical URL if this page has duplicates"
            />
            
            <InputField
              label="Meta Image"
              name="metaImage"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              description="Image that appears when sharing on social media"
            />
            
            {formData.metaImage && (
              <div className="mt-2">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Preview:</p>
                <div className="w-32 h-32 border border-gray-200 dark:border-gray-700 rounded overflow-hidden">
                  <img 
                    src={formData.metaImage instanceof File ? URL.createObjectURL(formData.metaImage) : formData.metaImage} 
                    alt="Meta preview" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
            
            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const SEOPageItem = ({ page, onEdit, onDelete }) => {
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-medium text-gray-800 dark:text-white">{page.title}</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{page.slug}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">{page.description}</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(page)}
            className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-full"
          >
            <FiEdit size={16} />
          </button>
          <button
            onClick={() => onDelete(page.id)}
            className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-full"
          >
            <FiTrash size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

const Settings = () => {
  const [formData, setFormData] = useState({
    keyword: '',
    metaDescription: '',
    logo: null,
    smtpHost: '',
    smtpPort: '',
    smtpUsername: '',
    smtpPassword: '',
    whatsappApiKey: '',
    googleAnalyticsId: '',
    googleAnalyticsCode: '',
    talkToScript: '',
    adsScript: '',
    googleAuthClientId: '',
    
    // New fields for Firebase, Search Console, and Sitemap
    firebaseApiKey: '',
    firebaseAuthDomain: '',
    firebaseProjectId: '',
    firebaseStorageBucket: '',
    firebaseMessagingSenderId: '',
    firebaseAppId: '',
    firebaseMeasurementId: '',
    searchConsoleVerificationCode: '',
    sitemapPath: '/sitemap.xml',
    sitemapAutoGenerate: true,
    sitemapLastGenerated: '',
    sitemapFrequency: 'daily',
  });

  const [seoPages, setSeoPages] = useState([
    {
      id: '1',
      title: 'Homepage',
      slug: '/',
      description: 'The main landing page of our website',
      keywords: 'home, main, landing',
      canonicalUrl: '',
      metaImage: null
    },
  ]);

  const [editingPage, setEditingPage] = useState(null);
  const [showPageEditor, setShowPageEditor] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    seo: true,
    firebase: true,
    searchConsole: true,
    sitemap: true,
    logo: true,
    smtp: true,
    whatsapp: true,
    analytics: true,
    chatbot: true,
    ads: true,
    auth: true
  });
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const sections = [
    { id: 'seo', title: 'SEO', icon: '🔍' },
    { id: 'firebase', title: 'Firebase', icon: '🔥' },
    { id: 'searchConsole', title: 'Search Console', icon: '🔎' },
    { id: 'sitemap', title: 'Sitemap', icon: '🗺️' },
    { id: 'logo', title: 'Branding', icon: '🖼️' },
    { id: 'smtp', title: 'Email', icon: '✉️' },
    { id: 'whatsapp', title: 'WhatsApp', icon: '💬' },
    { id: 'analytics', title: 'Analytics', icon: '📊' },
    { id: 'chatbot', title: 'Chatbot', icon: '🤖' },
    { id: 'ads', title: 'Ads', icon: '💰' },
    { id: 'auth', title: 'Auth', icon: '🔐' }
  ];

  const validate = () => {
    const newErrors = {};
    if (!formData.keyword.trim()) {
      newErrors.keyword = 'Keyword is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setTimeout(() => setSubmitSuccess(false), 3000);
      }, 1500);
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setExpandedSections(prev => ({ ...prev, [sectionId]: true }));
      setMobileNavOpen(false);
    }
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleAddNewPage = () => {
    setEditingPage(null);
    setShowPageEditor(true);
  };

  const handleEditPage = (page) => {
    setEditingPage(page);
    setShowPageEditor(true);
  };

  const handleDeletePage = (id) => {
    setSeoPages(prev => prev.filter(page => page.id !== id));
  };

  const handleSavePage = (pageData) => {
    if (editingPage) {
      // Update existing page
      setSeoPages(prev => prev.map(page => 
        page.id === editingPage.id ? { ...pageData, id: editingPage.id } : page
      ));
    } else {
      // Add new page
      setSeoPages(prev => [...prev, { ...pageData, id: Date.now().toString() }]);
    }
    setShowPageEditor(false);
  };

  const handleGenerateSitemap = () => {
    setIsSubmitting(true);
    // Simulate sitemap generation
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData(prev => ({
        ...prev,
        sitemapLastGenerated: new Date().toLocaleString()
      }));
      setTimeout(() => setSubmitSuccess(false), 3000);
    }, 2000);
  };

  return (
    <div className="flex-1 w-full bg-slate-100 ">
      <Sidebar />
      <div className="min-h-screen ml-55 bg-gray-50 dark:bg-gray-900">
        {/* Top Navigation Bar */}
        <nav className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              {/* <div className="flex items-center">
                <h1 className="text-xl font-bold text-gray-800 dark:text-white">
                  Site Configuration
                </h1>
              </div> */}
              
              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-4">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`px-3 py-2 rounded-md text-sm font-medium ${expandedSections[section.id] ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                  >
                    {section.title}
                  </button>
                ))}
              </div>

              <div className="flex items-center">
              
                {/* Mobile menu button */}
                <button
                  className="md:hidden ml-4 inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none"
                  onClick={() => setMobileNavOpen(!mobileNavOpen)}
                >
                  {mobileNavOpen ? <FiClose size={20} /> : <FiMenu size={20} />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileNavOpen && (
            <div className="md:hidden bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left ${expandedSections[section.id] ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                  >
                    {section.title}
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>

        {/* Main Content */}
        <div className="max-w-5xl mx-auto p-6 space-y-8">
          {submitSuccess && (
            <div className="flex items-center justify-center bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-100 px-4 py-3 rounded-lg animate-fade-in">
              <FiCheckCircle className="mr-2" />
              Settings saved successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div id="seo">
              <SettingCard 
                title="SEO Settings" 
                description="Optimize your site for search engines"
                isOpen={expandedSections.seo}
                onToggle={() => toggleSection('seo')}
              >
                <InputField
                  label="Keyword"
                  name="keyword"
                  placeholder="Enter main keyword"
                  value={formData.keyword}
                  onChange={handleChange}
                  error={errors.keyword}
                  required
                  description="Primary keyword for your website"
                />
                
                <InputField
                  label="Default Meta Description"
                  name="metaDescription"
                  type="textarea"
                  placeholder="A brief description of your website for search results"
                  value={formData.metaDescription}
                  onChange={handleChange}
                  description="Recommended length: 150-160 characters (currently optimal)"
                  maxLength={160}
                  error={errors.metaDescription}
                />
                
                <div className="pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Page-Specific SEO</h3>
                    <button
                      onClick={handleAddNewPage}
                      className="flex items-center px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm"
                    >
                      <FiPlus className="mr-1" /> Add Page
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    {seoPages.map(page => (
                      <SEOPageItem 
                        key={page.id} 
                        page={page} 
                        onEdit={handleEditPage}
                        onDelete={handleDeletePage}
                      />
                    ))}
                  </div>
                </div>
              </SettingCard>
            </div>

            {/* Firebase Configuration Section */}
            <div id="firebase">
              <SettingCard
                title="Firebase Configuration"
                description="Connect your Firebase project"
                isOpen={expandedSections.firebase}
                onToggle={() => toggleSection('firebase')}
              >
                <InputField
                  label="API Key"
                  name="firebaseApiKey"
                  placeholder="AIzaSy..."
                  value={formData.firebaseApiKey}
                  onChange={handleChange}
                  description="Your Firebase API key"
                  required
                />
                
                <InputField
                  label="Auth Domain"
                  name="firebaseAuthDomain"
                  placeholder="your-project.firebaseapp.com"
                  value={formData.firebaseAuthDomain}
                  onChange={handleChange}
                  description="Firebase authentication domain"
                  required
                />
                
                <InputField
                  label="Project ID"
                  name="firebaseProjectId"
                  placeholder="your-project-id"
                  value={formData.firebaseProjectId}
                  onChange={handleChange}
                  description="Your Firebase project ID"
                  required
                />
                
                <InputField
                  label="Storage Bucket"
                  name="firebaseStorageBucket"
                  placeholder="your-project.appspot.com"
                  value={formData.firebaseStorageBucket}
                  onChange={handleChange}
                  description="Firebase storage bucket URL"
                />
                
                <InputField
                  label="Messaging Sender ID"
                  name="firebaseMessagingSenderId"
                  placeholder="1234567890"
                  value={formData.firebaseMessagingSenderId}
                  onChange={handleChange}
                  description="Firebase Cloud Messaging sender ID"
                />
                
                <InputField
                  label="App ID"
                  name="firebaseAppId"
                  placeholder="1:1234567890:web:abcd1234"
                  value={formData.firebaseAppId}
                  onChange={handleChange}
                  description="Your Firebase app ID"
                  required
                />
                
                <InputField
                  label="Measurement ID"
                  name="firebaseMeasurementId"
                  placeholder="G-ABCDE12345"
                  value={formData.firebaseMeasurementId}
                  onChange={handleChange}
                  description="Firebase Analytics measurement ID"
                />
              </SettingCard>
            </div>

            {/* Search Console Section */}
            <div id="searchConsole">
              <SettingCard
                title="Search Console"
                description="Verify your site with Google Search Console"
                isOpen={expandedSections.searchConsole}
                onToggle={() => toggleSection('searchConsole')}
              >
                <InputField
                  label="Verification Code"
                  name="searchConsoleVerificationCode"
                  placeholder="Enter meta tag content"
                  value={formData.searchConsoleVerificationCode}
                  onChange={handleChange}
                  description="Paste the content from the meta tag provided by Google"
                />
                
                <div className="pt-2">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Verification Status
                  </p>
                  <div className="flex items-center bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-200 px-4 py-3 rounded-lg">
                    <FiAlertCircle className="mr-2" />
                    <span>Not verified. Add verification code to verify your site.</span>
                  </div>
                </div>
              </SettingCard>
            </div>

            {/* Sitemap Section */}
            <div id="sitemap">
              <SettingCard
                title="Sitemap Configuration"
                description="Manage your website sitemap"
                isOpen={expandedSections.sitemap}
                onToggle={() => toggleSection('sitemap')}
              >
                <ToggleSwitch
                  label="Auto-generate Sitemap"
                  checked={formData.sitemapAutoGenerate}
                  onChange={(value) => setFormData(prev => ({ ...prev, sitemapAutoGenerate: value }))}
                  description="Automatically generate sitemap when content changes"
                />
                
                <InputField
                  label="Sitemap Path"
                  name="sitemapPath"
                  placeholder="/sitemap.xml"
                  value={formData.sitemapPath}
                  onChange={handleChange}
                  description="The URL path where your sitemap is located"
                />
                
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Update Frequency
                  </label>
                  <select
                    name="sitemapFrequency"
                    value={formData.sitemapFrequency}
                    onChange={handleChange}
                    className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  >
                    <option value="always">Always</option>
                    <option value="hourly">Hourly</option>
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="yearly">Yearly</option>
                    <option value="never">Never</option>
                  </select>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    <FiInfo className="mr-1 inline" /> How frequently the page is likely to change
                  </p>
                </div>
                
                <div className="pt-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Last Generated
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {formData.sitemapLastGenerated || 'Never generated'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleGenerateSitemap}
                      disabled={isSubmitting}
                      className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Generating...
                        </>
                      ) : (
                        <>
                          <FiRefreshCw className="mr-2" /> Generate Now
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </SettingCard>
            </div>

            <div id="logo">
              <SettingCard 
                title="Branding" 
                description="Upload your site logo and branding elements"
                isOpen={expandedSections.logo}
                onToggle={() => toggleSection('logo')}
              >
                <InputField
                  label="Site Logo"
                  name="logo"
                  type="file"
                  accept="image/*"
                  onChange={handleChange}
                  description="Recommended size: 200x50px, PNG format with transparent background"
                />
                {formData.logo && (
                  <div className="mt-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700">
                    <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Logo Preview</h3>
                    <div className="flex items-center justify-center p-4 bg-white dark:bg-gray-800 rounded">
                      <img 
                        src={URL.createObjectURL(formData.logo)} 
                        alt="Logo preview" 
                        className="max-h-20 max-w-full object-contain"
                      />
                    </div>
                  </div>
                )}
              </SettingCard>
            </div>

            <div id="smtp">
              <SettingCard 
                title="Email Settings" 
                description="Configure your SMTP email service"
                isOpen={expandedSections.smtp}
                onToggle={() => toggleSection('smtp')}
              >
                <InputField
                  label="SMTP Host"
                  name="smtpHost"
                  placeholder="smtp.example.com"
                  value={formData.smtpHost}
                  onChange={handleChange}
                  error={errors.smtpHost}
                  description="Hostname of your email server"
                />
                
                <InputField
                  label="SMTP Port"
                  name="smtpPort"
                  type="number"
                  placeholder="587"
                  value={formData.smtpPort}
                  onChange={handleChange}
                  error={errors.smtpPort}
                  description="Port number for SMTP (usually 587 for TLS)"
                />
                
                <InputField
                  label="SMTP Username"
                  name="smtpUsername"
                  placeholder="your@email.com"
                  value={formData.smtpUsername}
                  onChange={handleChange}
                  error={errors.smtpUsername}
                  description="Username for SMTP authentication"
                />
                
                <InputField
                  label="SMTP Password"
                  name="smtpPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.smtpPassword}
                  onChange={handleChange}
                  error={errors.smtpPassword}
                  description="Password for SMTP authentication"
                />
              </SettingCard>
            </div>

            <div id="whatsapp">
              <SettingCard 
                title="WhatsApp Integration" 
                description="Connect your WhatsApp Business API"
                isOpen={expandedSections.whatsapp}
                onToggle={() => toggleSection('whatsapp')}
              >
                <InputField
                  label="WhatsApp API Key"
                  name="whatsappApiKey"
                  placeholder="Enter your WhatsApp API key"
                  value={formData.whatsappApiKey}
                  onChange={handleChange}
                  error={errors.whatsappApiKey}
                  description="Get this from your WhatsApp Business account"
                />
              </SettingCard>
            </div>

            <div id="analytics">
              <SettingCard 
                title="Analytics" 
                description="Configure analytics tracking"
                isOpen={expandedSections.analytics}
                onToggle={() => toggleSection('analytics')}
              >
                <InputField
                  label="Google Analytics ID"
                  name="googleAnalyticsId"
                  placeholder="UA-XXXXX-Y or G-XXXXXX"
                  value={formData.googleAnalyticsId}
                  onChange={handleChange}
                  error={errors.googleAnalyticsId}
                  description="Your Google Analytics tracking ID"
                />
                
                <InputField
                  label="Google Analytics Code"
                  name="googleAnalyticsCode"
                  type="textarea"
                  placeholder="Paste your Google Analytics JavaScript code here"
                  value={formData.googleAnalyticsCode}
                  onChange={handleChange}
                  description="Full tracking code from Google Analytics"
                />
              </SettingCard>
            </div>

            <div id="chatbot">
              <SettingCard 
                title="Chatbot" 
                description="Configure your site chatbot"
                isOpen={expandedSections.chatbot}
                onToggle={() => toggleSection('chatbot')}
              >
                <InputField
                  label="TalkTo Script"
                  name="talkToScript"
                  type="textarea"
                  placeholder="Paste your TalkTo script here"
                  value={formData.talkToScript}
                  onChange={handleChange}
                  error={errors.talkToScript}
                  description="JavaScript code for your chatbot integration"
                />
              </SettingCard>
            </div>

            <div id="ads">
              <SettingCard 
                title="Advertising" 
                description="Manage ad scripts and configurations"
                isOpen={expandedSections.ads}
                onToggle={() => toggleSection('ads')}
              >
                <InputField
                  label="Ads Script"
                  name="adsScript"
                  type="textarea"
                  placeholder="Paste your ad script here"
                  value={formData.adsScript}
                  onChange={handleChange}
                  error={errors.adsScript}
                  description="JavaScript code for your ad network"
                />
              </SettingCard>
            </div>

            <div id="auth">
              <SettingCard 
                title="Authentication" 
                description="Configure login and authentication"
                isOpen={expandedSections.auth}
                onToggle={() => toggleSection('auth')}
              >
                <InputField
                  label="Google Auth Client ID"
                  name="googleAuthClientId"
                  placeholder="Enter your Google OAuth client ID"
                  value={formData.googleAuthClientId}
                  onChange={handleChange}
                  error={errors.googleAuthClientId}
                  description="Client ID for Google OAuth authentication"
                />
              </SettingCard>
            </div>

            <div className="sticky bottom-0 bg-white dark:bg-gray-800 py-4 border-t border-gray-200 dark:border-gray-700 shadow-lg rounded-t-xl md:hidden">
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-xl font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saving...
                    </>
                  ) : (
                    <>
                      <FiSave className="mr-2" /> Save
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* SEO Page Editor Modal */}
        {showPageEditor && (
          <SEOPageEditor 
            page={editingPage}
            onSave={handleSavePage}
            onClose={() => setShowPageEditor(false)}
          />
        )}
      </div>
    </div>
  );
};

export default Settings;