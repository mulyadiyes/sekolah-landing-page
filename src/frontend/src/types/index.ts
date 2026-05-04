export interface Program {
  id: string;
  icon: string;
  title: string;
  ageRange: string;
  description: string;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  photoUrl: string;
  bio: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  mapUrl: string;
}
