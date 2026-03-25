// ========= Copyright 2025-2026 @ Eigent.ai All Rights Reserved. =========
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ========= Copyright 2025-2026 @ Eigent.ai All Rights Reserved. =========

import logoBlack from '@/assets/logo/logo_black.png';
import logoWhite from '@/assets/logo/logo_white.png';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useBrandStore } from '@/store/brandStore';
import { useAuthStore } from '@/store/authStore';
import { RotateCcw, Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

function LogoUploadSection({
  label,
  currentLogo,
  defaultLogo,
  onUpload,
  onRemove,
}: {
  label: string;
  currentLogo: string | null;
  defaultLogo: string;
  onUpload: (base64: string) => void;
  onRemove: () => void;
}) {
  const { t } = useTranslation();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      onUpload(reader.result as string);
    };
    reader.readAsDataURL(file);
    // Reset input so the same file can be re-selected
    e.target.value = '';
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="text-body-sm font-semibold text-text-heading">{label}</div>
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-32 items-center justify-center rounded-lg border border-border-secondary bg-surface-tertiary px-3">
          <img
            src={currentLogo ?? defaultLogo}
            alt="brand-logo"
            className="h-8 max-w-full object-contain"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => inputRef.current?.click()}
          >
            <Upload className="h-4 w-4" />
            {t('setting.brand-upload-logo')}
          </Button>
          {currentLogo && (
            <Button variant="outline" size="sm" onClick={onRemove}>
              {t('setting.brand-reset')}
            </Button>
          )}
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}

export default function SettingBrand() {
  const { t } = useTranslation();
  const { appearance } = useAuthStore();
  const {
    brandName,
    brandLogoLight,
    brandLogoDark,
    primaryColor,
    setBrandName,
    setBrandLogoLight,
    setBrandLogoDark,
    setPrimaryColor,
    resetBrand,
  } = useBrandStore();

  const [nameInput, setNameInput] = useState(brandName);
  const [colorInput, setColorInput] = useState(primaryColor ?? '#6366f1');

  const handleNameBlur = () => {
    setBrandName(nameInput);
    toast.success(t('setting.configuration-saved-successfully'));
  };

  const handleColorChange = (value: string) => {
    setColorInput(value);
    setPrimaryColor(value);
  };

  const handleReset = () => {
    resetBrand();
    setNameInput('');
    setColorInput('#6366f1');
    toast.success(t('setting.reset-success'));
  };

  const defaultLightLogo = logoBlack;
  const defaultDarkLogo = logoWhite;

  return (
    <div className="m-auto h-auto w-full flex-1">
      {/* Header */}
      <div className="mx-auto flex w-full max-w-[900px] items-center justify-between px-6 pb-6 pt-8">
        <div className="flex w-full flex-row items-center justify-between gap-4">
          <div className="flex flex-col">
            <div className="text-heading-sm font-bold text-text-heading">
              {t('setting.brand')}
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" />
            {t('setting.brand-reset')}
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="mb-xl flex flex-col gap-6 px-6">
        {/* Brand Name */}
        <div className="flex flex-col gap-4 rounded-2xl bg-surface-secondary px-6 py-4">
          <div className="text-body-base font-bold text-text-heading">
            {t('setting.brand-name')}
          </div>
          <Input
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            onBlur={handleNameBlur}
            placeholder={t('setting.brand-name-placeholder')}
            className="max-w-sm"
          />
        </div>

        {/* Logo Section */}
        <div className="flex flex-col gap-4 rounded-2xl bg-surface-secondary px-6 py-4">
          <div className="text-body-base font-bold text-text-heading">
            {t('setting.brand-preview')}
          </div>
          <div className="flex flex-col gap-6">
            <LogoUploadSection
              label={t('setting.brand-logo-light')}
              currentLogo={brandLogoLight}
              defaultLogo={defaultLightLogo}
              onUpload={setBrandLogoLight}
              onRemove={() => setBrandLogoLight(null)}
            />
            <LogoUploadSection
              label={t('setting.brand-logo-dark')}
              currentLogo={brandLogoDark}
              defaultLogo={defaultDarkLogo}
              onUpload={setBrandLogoDark}
              onRemove={() => setBrandLogoDark(null)}
            />
          </div>

          {/* Live Preview */}
          <div className="mt-2 flex flex-col gap-2">
            <div className="text-body-sm font-semibold text-text-heading">
              {t('setting.brand-preview')}
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-border-secondary bg-surface-tertiary px-4 py-3">
              <img
                src={
                  appearance === 'dark'
                    ? (brandLogoDark ?? defaultDarkLogo)
                    : (brandLogoLight ?? defaultLightLogo)
                }
                alt="preview"
                className="h-6 object-contain"
              />
              {brandName && (
                <span className="text-body-base font-semibold text-text-heading">
                  {brandName}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Primary Color */}
        <div className="flex flex-col gap-4 rounded-2xl bg-surface-secondary px-6 py-4">
          <div className="text-body-base font-bold text-text-heading">
            {t('setting.brand-primary-color')}
          </div>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={colorInput}
              onChange={(e) => handleColorChange(e.target.value)}
              className="h-10 w-10 cursor-pointer rounded-lg border border-border-secondary bg-transparent p-0.5"
            />
            <Input
              value={colorInput}
              onChange={(e) => handleColorChange(e.target.value)}
              placeholder="#6366f1"
              className="w-36 font-mono"
              maxLength={7}
            />
            {primaryColor && (
              <div
                className="h-8 w-8 rounded-full border border-border-secondary"
                style={{ backgroundColor: primaryColor }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
