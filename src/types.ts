export interface TechStack {
  name: string;
  link: string;
}

export interface Project {
  title: string;
  subTitle: string;
  imageUrl: string;
  bannerImage?: string;
  projectOverView: string;
  featured?: boolean;
  highlights?: string[];
  techUsed: TechStack[];
  gitLink?: string;
  viewLink?: string;
  details: {
    para1: string;
    para2: string;
    para3: string;
  };
}
