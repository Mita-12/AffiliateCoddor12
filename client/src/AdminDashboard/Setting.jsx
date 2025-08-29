import { useState } from 'react';
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  Mail, 
  Key, 
  MessageSquare, 
  CreditCard, 
  LineChart, 
  Monitor, 
  Image, 
  Search 
} from "lucide-react";

const SettingsDashboard = () => {
  const [settings, setSettings] = useState({
    // SMTP Settings
    smtp: {
      host: '',
      port: '',
      username: '',
      password: '',
      encryption: 'tls',
      fromEmail: '',
      fromName: '',
    },
    
    // Google Auth API
    googleAuth: {
      clientId: '',
      clientSecret: '',
      redirectUri: '',
      enabled: false,
    },
    
    // SMS API
    smsApi: {
      provider: 'twilio',
      accountSid: '',
      authToken: '',
      fromNumber: '',
      enabled: false,
    },
    
    // Payment Gateway
    paymentGateway: {
      stripe: {
        publishableKey: '',
        secretKey: '',
        enabled: false,
      },
      paypal: {
        clientId: '',
        secret: '',
        enabled: false,
      },
    },
    
    // Google Analytics
    googleAnalytics: {
      trackingId: '',
      enabled: false,
    },
    
    // Google AdSense
    googleAdSense: {
      publisherId: '',
      enabled: false,
    },
    
    // Logo Settings
    logo: {
      currentLogo: null,
      favicon: null,
      altText: '',
    },
    
    // SEO Settings
    seo: {
      metaTitle: '',
      metaDescription: '',
      metaKeywords: '',
      canonicalUrl: '',
      robotsTxt: '',
      sitemapEnabled: true,
    },
  });

  const handleInputChange = (section, field, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleNestedInputChange = (section, subsection, field, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [subsection]: {
          ...prev[section][subsection],
          [field]: value
        }
      }
    }));
  };

  const handleFileUpload = (field, file) => {
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      setSettings(prev => ({
        ...prev,
        logo: {
          ...prev.logo,
          [field]: e.target.result
        }
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (section) => {
    console.log(`Saving ${section} settings:`, settings[section]);
    alert(`${section.charAt(0).toUpperCase() + section.slice(1)} settings saved successfully!`);
  };

  return (
    <div className="w-full p-4">
      <h1 className="text-2xl font-bold mb-6">Application Settings</h1>
      
      <Tabs defaultValue="smtp" className="w-full">
        <TabsList className="grid w-full grid-cols-8">
          <TabsTrigger value="smtp" className="flex items-center gap-2">
            <Mail className="h-4 w-4" /> SMTP
          </TabsTrigger>
          <TabsTrigger value="googleAuth" className="flex items-center gap-2">
            <Key className="h-4 w-4" /> Google Auth
          </TabsTrigger>
          <TabsTrigger value="smsApi" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" /> SMS API
          </TabsTrigger>
          <TabsTrigger value="paymentGateway" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" /> Payments
          </TabsTrigger>
          <TabsTrigger value="googleAnalytics" className="flex items-center gap-2">
            <LineChart className="h-4 w-4" /> Analytics
          </TabsTrigger>
          <TabsTrigger value="googleAdSense" className="flex items-center gap-2">
            <Monitor className="h-4 w-4" /> AdSense
          </TabsTrigger>
          <TabsTrigger value="logo" className="flex items-center gap-2">
            <Image className="h-4 w-4" /> Logo
          </TabsTrigger>
          <TabsTrigger value="seo" className="flex items-center gap-2">
            <Search className="h-4 w-4" /> SEO
          </TabsTrigger>
        </TabsList>
        
        {/* SMTP Settings */}
        <TabsContent value="smtp" className="p-4 border rounded-b-lg">
          <h2 className="text-xl font-semibold mb-4">SMTP Email Settings</h2>
          <div className="space-y-4">
            <div>
              <Label htmlFor="smtpHost">SMTP Host</Label>
              <Input
                id="smtpHost"
                value={settings.smtp.host}
                onChange={(e) => handleInputChange('smtp', 'host', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="smtpPort">SMTP Port</Label>
              <Input
                id="smtpPort"
                type="number"
                value={settings.smtp.port}
                onChange={(e) => handleInputChange('smtp', 'port', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="smtpUsername">Username</Label>
              <Input
                id="smtpUsername"
                value={settings.smtp.username}
                onChange={(e) => handleInputChange('smtp', 'username', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="smtpPassword">Password</Label>
              <Input
                id="smtpPassword"
                type="password"
                value={settings.smtp.password}
                onChange={(e) => handleInputChange('smtp', 'password', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="fromEmail">From Email</Label>
              <Input
                id="fromEmail"
                type="email"
                value={settings.smtp.fromEmail}
                onChange={(e) => handleInputChange('smtp', 'fromEmail', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="fromName">From Name</Label>
              <Input
                id="fromName"
                value={settings.smtp.fromName}
                onChange={(e) => handleInputChange('smtp', 'fromName', e.target.value)}
              />
            </div>
            <Button onClick={() => handleSubmit('smtp')}>Save SMTP Settings</Button>
          </div>
        </TabsContent>
        
        {/* Google Auth API */}
        <TabsContent value="googleAuth" className="p-4 border rounded-b-lg">
          <h2 className="text-xl font-semibold mb-4">Google Authentication API</h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Switch
                id="google-auth-enabled"
                checked={settings.googleAuth.enabled}
                onCheckedChange={(checked) => handleInputChange('googleAuth', 'enabled', checked)}
              />
              <Label htmlFor="google-auth-enabled">Enable Google Authentication</Label>
            </div>
            <div>
              <Label htmlFor="clientId">Client ID</Label>
              <Input
                id="clientId"
                value={settings.googleAuth.clientId}
                onChange={(e) => handleInputChange('googleAuth', 'clientId', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="clientSecret">Client Secret</Label>
              <Input
                id="clientSecret"
                type="password"
                value={settings.googleAuth.clientSecret}
                onChange={(e) => handleInputChange('googleAuth', 'clientSecret', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="redirectUri">Redirect URI</Label>
              <Input
                id="redirectUri"
                value={settings.googleAuth.redirectUri}
                onChange={(e) => handleInputChange('googleAuth', 'redirectUri', e.target.value)}
              />
            </div>
            <Button onClick={() => handleSubmit('googleAuth')}>Save Google Auth Settings</Button>
          </div>
        </TabsContent>
        
        {/* SMS API */}
        <TabsContent value="smsApi" className="p-4 border rounded-b-lg">
          <h2 className="text-xl font-semibold mb-4">SMS API Settings</h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Switch
                id="sms-enabled"
                checked={settings.smsApi.enabled}
                onCheckedChange={(checked) => handleInputChange('smsApi', 'enabled', checked)}
              />
              <Label htmlFor="sms-enabled">Enable SMS Notifications</Label>
            </div>
            <div>
              <Label htmlFor="accountSid">Account SID</Label>
              <Input
                id="accountSid"
                value={settings.smsApi.accountSid}
                onChange={(e) => handleInputChange('smsApi', 'accountSid', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="authToken">Auth Token</Label>
              <Input
                id="authToken"
                type="password"
                value={settings.smsApi.authToken}
                onChange={(e) => handleInputChange('smsApi', 'authToken', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="fromNumber">From Number</Label>
              <Input
                id="fromNumber"
                value={settings.smsApi.fromNumber}
                onChange={(e) => handleInputChange('smsApi', 'fromNumber', e.target.value)}
              />
            </div>
            <Button onClick={() => handleSubmit('smsApi')}>Save SMS Settings</Button>
          </div>
        </TabsContent>
        
        {/* Payment Gateway */}
        <TabsContent value="paymentGateway" className="p-4 border rounded-b-lg">
          <h2 className="text-xl font-semibold mb-4">Payment Gateway Settings</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-3">Stripe</h3>
              <div className="flex items-center space-x-2 mb-4">
                <Switch
                  id="stripe-enabled"
                  checked={settings.paymentGateway.stripe.enabled}
                  onCheckedChange={(checked) => handleNestedInputChange('paymentGateway', 'stripe', 'enabled', checked)}
                />
                <Label htmlFor="stripe-enabled">Enable Stripe</Label>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="stripePublishableKey">Publishable Key</Label>
                  <Input
                    id="stripePublishableKey"
                    value={settings.paymentGateway.stripe.publishableKey}
                    onChange={(e) => handleNestedInputChange('paymentGateway', 'stripe', 'publishableKey', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="stripeSecretKey">Secret Key</Label>
                  <Input
                    id="stripeSecretKey"
                    type="password"
                    value={settings.paymentGateway.stripe.secretKey}
                    onChange={(e) => handleNestedInputChange('paymentGateway', 'stripe', 'secretKey', e.target.value)}
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-3">PayPal</h3>
              <div className="flex items-center space-x-2 mb-4">
                <Switch
                  id="paypal-enabled"
                  checked={settings.paymentGateway.paypal.enabled}
                  onCheckedChange={(checked) => handleNestedInputChange('paymentGateway', 'paypal', 'enabled', checked)}
                />
                <Label htmlFor="paypal-enabled">Enable PayPal</Label>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="paypalClientId">Client ID</Label>
                  <Input
                    id="paypalClientId"
                    value={settings.paymentGateway.paypal.clientId}
                    onChange={(e) => handleNestedInputChange('paymentGateway', 'paypal', 'clientId', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="paypalSecret">Secret</Label>
                  <Input
                    id="paypalSecret"
                    type="password"
                    value={settings.paymentGateway.paypal.secret}
                    onChange={(e) => handleNestedInputChange('paymentGateway', 'paypal', 'secret', e.target.value)}
                  />
                </div>
              </div>
            </div>
            
            <Button onClick={() => handleSubmit('paymentGateway')}>Save Payment Settings</Button>
          </div>
        </TabsContent>
        
        {/* Google Analytics */}
        <TabsContent value="googleAnalytics" className="p-4 border rounded-b-lg">
          <h2 className="text-xl font-semibold mb-4">Google Analytics</h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Switch
                id="analytics-enabled"
                checked={settings.googleAnalytics.enabled}
                onCheckedChange={(checked) => handleInputChange('googleAnalytics', 'enabled', checked)}
              />
              <Label htmlFor="analytics-enabled">Enable Google Analytics</Label>
            </div>
            <div>
              <Label htmlFor="trackingId">Tracking ID</Label>
              <Input
                id="trackingId"
                value={settings.googleAnalytics.trackingId}
                onChange={(e) => handleInputChange('googleAnalytics', 'trackingId', e.target.value)}
                placeholder="UA-XXXXX-Y or G-XXXXXXX"
              />
            </div>
            <Button onClick={() => handleSubmit('googleAnalytics')}>Save Analytics Settings</Button>
          </div>
        </TabsContent>
        
        {/* Google AdSense */}
        <TabsContent value="googleAdSense" className="p-4 border rounded-b-lg">
          <h2 className="text-xl font-semibold mb-4">Google AdSense</h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Switch
                id="adsense-enabled"
                checked={settings.googleAdSense.enabled}
                onCheckedChange={(checked) => handleInputChange('googleAdSense', 'enabled', checked)}
              />
              <Label htmlFor="adsense-enabled">Enable Google AdSense</Label>
            </div>
            <div>
              <Label htmlFor="publisherId">Publisher ID</Label>
              <Input
                id="publisherId"
                value={settings.googleAdSense.publisherId}
                onChange={(e) => handleInputChange('googleAdSense', 'publisherId', e.target.value)}
                placeholder="pub-XXXXXXXXXXXXXXXX"
              />
            </div>
            <Button onClick={() => handleSubmit('googleAdSense')}>Save AdSense Settings</Button>
          </div>
        </TabsContent>
        
        {/* Logo Settings */}
        <TabsContent value="logo" className="p-4 border rounded-b-lg">
          <h2 className="text-xl font-semibold mb-4">Logo & Branding</h2>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              {settings.logo.currentLogo ? (
                <img 
                  src={settings.logo.currentLogo} 
                  alt="Current logo" 
                  className="w-24 h-24 object-contain border rounded"
                />
              ) : (
                <div className="w-24 h-24 border rounded flex items-center justify-center bg-gray-100">
                  <span className="text-gray-400">No logo</span>
                </div>
              )}
              <div>
                <Label htmlFor="logoUpload">Main Logo</Label>
                <input
                  id="logoUpload"
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={(e) => handleFileUpload('currentLogo', e.target.files?.[0])}
                />
                <Button asChild variant="outline">
                  <label htmlFor="logoUpload" className="cursor-pointer">
                    Upload Logo
                  </label>
                </Button>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {settings.logo.favicon ? (
                <img 
                  src={settings.logo.favicon} 
                  alt="Current favicon" 
                  className="w-8 h-8 object-contain border rounded"
                />
              ) : (
                <div className="w-8 h-8 border rounded flex items-center justify-center bg-gray-100">
                  <span className="text-gray-400 text-xs">No favicon</span>
                </div>
              )}
              <div>
                <Label htmlFor="faviconUpload">Favicon</Label>
                <input
                  id="faviconUpload"
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={(e) => handleFileUpload('favicon', e.target.files?.[0])}
                />
                <Button asChild variant="outline">
                  <label htmlFor="faviconUpload" className="cursor-pointer">
                    Upload Favicon
                  </label>
                </Button>
              </div>
            </div>
            
            <div>
              <Label htmlFor="altText">Logo Alt Text</Label>
              <Input
                id="altText"
                value={settings.logo.altText}
                onChange={(e) => handleInputChange('logo', 'altText', e.target.value)}
              />
            </div>
            
            <Button onClick={() => handleSubmit('logo')}>Save Logo Settings</Button>
          </div>
        </TabsContent>
        
        {/* SEO Settings */}
        <TabsContent value="seo" className="p-4 border rounded-b-lg">
          <h2 className="text-xl font-semibold mb-4">SEO Settings</h2>
          <div className="space-y-4">
            <div>
              <Label htmlFor="metaTitle">Meta Title</Label>
              <Input
                id="metaTitle"
                value={settings.seo.metaTitle}
                onChange={(e) => handleInputChange('seo', 'metaTitle', e.target.value)}
              />
              <p className="text-sm text-muted-foreground mt-1">Typically 50-60 characters</p>
            </div>
            
            <div>
              <Label htmlFor="metaDescription">Meta Description</Label>
              <textarea
                id="metaDescription"
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 min-h-[80px]"
                value={settings.seo.metaDescription}
                onChange={(e) => handleInputChange('seo', 'metaDescription', e.target.value)}
              />
              <p className="text-sm text-muted-foreground mt-1">Typically 150-160 characters</p>
            </div>
            
            <div>
              <Label htmlFor="metaKeywords">Meta Keywords</Label>
              <Input
                id="metaKeywords"
                value={settings.seo.metaKeywords}
                onChange={(e) => handleInputChange('seo', 'metaKeywords', e.target.value)}
              />
              <p className="text-sm text-muted-foreground mt-1">Comma-separated keywords</p>
            </div>
            
            <div>
              <Label htmlFor="canonicalUrl">Canonical URL</Label>
              <Input
                id="canonicalUrl"
                value={settings.seo.canonicalUrl}
                onChange={(e) => handleInputChange('seo', 'canonicalUrl', e.target.value)}
              />
              <p className="text-sm text-muted-foreground mt-1">Default canonical URL for your site</p>
            </div>
            
            <div>
              <Label htmlFor="robotsTxt">robots.txt Content</Label>
              <textarea
                id="robotsTxt"
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 min-h-[100px]"
                value={settings.seo.robotsTxt}
                onChange={(e) => handleInputChange('seo', 'robotsTxt', e.target.value)}
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Switch
                id="sitemap-enabled"
                checked={settings.seo.sitemapEnabled}
                onCheckedChange={(checked) => handleInputChange('seo', 'sitemapEnabled', checked)}
              />
              <Label htmlFor="sitemap-enabled">Enable Sitemap Generation</Label>
            </div>
            
            <Button onClick={() => handleSubmit('seo')}>Save SEO Settings</Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SettingsDashboard;
