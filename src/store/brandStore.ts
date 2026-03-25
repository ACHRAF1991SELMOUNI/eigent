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

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface BrandState {
  // brand settings
  brandName: string;
  brandLogoLight: string | null; // base64 data URL for light theme
  brandLogoDark: string | null;  // base64 data URL for dark theme
  primaryColor: string | null;   // hex color e.g. "#6366f1"

  // setters
  setBrandName: (name: string) => void;
  setBrandLogoLight: (logo: string | null) => void;
  setBrandLogoDark: (logo: string | null) => void;
  setPrimaryColor: (color: string | null) => void;
  resetBrand: () => void;
}

const DEFAULT_STATE = {
  brandName: '',
  brandLogoLight: null,
  brandLogoDark: null,
  primaryColor: null,
};

export const useBrandStore = create<BrandState>()(
  persist(
    (set) => ({
      ...DEFAULT_STATE,

      setBrandName: (brandName) => set({ brandName }),
      setBrandLogoLight: (brandLogoLight) => set({ brandLogoLight }),
      setBrandLogoDark: (brandLogoDark) => set({ brandLogoDark }),
      setPrimaryColor: (primaryColor) => set({ primaryColor }),
      resetBrand: () => set({ ...DEFAULT_STATE }),
    }),
    {
      name: 'brand-store',
    }
  )
);
