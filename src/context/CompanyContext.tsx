import React, { createContext, useContext, useState } from 'react';
import type { CompanyProfile, AppSettings } from '../types';
import { dbService } from '../services/dbService';

interface CompanyContextType {
  company: CompanyProfile;
  settings: AppSettings;
  updateCompany: (profile: Partial<CompanyProfile>) => void;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
}

const CompanyContext = createContext<CompanyContextType | undefined>(undefined);

export const CompanyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [company, setCompany] = useState<CompanyProfile>(() => dbService.getCompanyProfile());
  const [settings, setSettings] = useState<AppSettings>(() => dbService.getSettings());

  const updateCompany = (profile: Partial<CompanyProfile>) => {
    const updated = dbService.updateCompanyProfile(profile);
    setCompany(updated);
  };

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    const updated = dbService.updateSettings(newSettings);
    setSettings(updated);
  };

  return (
    <CompanyContext.Provider value={{ company, settings, updateCompany, updateSettings }}>
      {children}
    </CompanyContext.Provider>
  );
};

export const useCompany = () => {
  const context = useContext(CompanyContext);
  if (!context) throw new Error('useCompany must be used within CompanyProvider');
  return context;
};
