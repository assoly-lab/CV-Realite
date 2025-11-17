"use client";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/app/components/ui/avatar";
import { Badge } from "../ui/badge";
import { useMemo, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import { Button } from "../ui/button";
import { RotateCcw, FilterIcon } from "lucide-react";

const coachesData = [
  {
    id: 6,
    name: "Mme Claudia Gaudiau Francisco",
    photoUrl: "/coaches/Claudia-Gaudiau-Francisco.jpg",
    hasS3Photo: true,
    linkedinUrl:
      "https://www.linkedin.com/in/claudia-gaudiau-francisco-42978485/",
    yearsOfExperience: 20,
    expertise: "Secrétaire Général chez Tectra Recrutement Maroc",
    sectors: "Ressources Humaines",
    description:
      "Claudia Gaudiau-Francisco est une figure influente dans le domaine de l'emploi et du capital humain au Maroc.",
    isActive: true,
    createdAt: "2025-05-09T05:42:53.209Z",
    updatedAt: "2025-06-05T05:03:01.817Z",
    category: "Job Angel",
    country: "MA",
    showOnHomepage: true,
  },
  {
    id: 16,
    name: "Mouna SEBBAH",
    photoUrl: "/coaches/Mouna-SEBBAH.jpg",
    hasS3Photo: true,
    linkedinUrl: "https://www.linkedin.com/in/mouna-sebbahi-16926b8/",
    yearsOfExperience: 15,
    expertise: "Coach Personnel et Professionnel Certifiée",
    sectors: "Ressources Humaines",
    description:
      "Orientation Académique et Professionnelle pour tout âge pour étudiants et Professionnelle,\r\nExperte en RH et Responsabilité Sociale des entreprises,\r\nExperte en Genre Certifiée",
    isActive: true,
    createdAt: "2025-05-25T07:16:08.057Z",
    updatedAt: "2025-06-05T04:24:51.051Z",
    category: "Coach développement personnel",
    country: "MA",
    showOnHomepage: true,
  },
  {
    id: 14,
    name: "Mme Lamiae Benmakhlouf",
    photoUrl: "/coaches/Lamiae-Benmakhlouf.jpg",
    hasS3Photo: true,
    linkedinUrl: "https://www.linkedin.com/in/lamiae-benmakhlouf-1016b029/",
    yearsOfExperience: 25,
    expertise: "Directeur Général Technopark (MITC)",
    sectors: "Startup & Entrepreneuriat",
    description:
      "Marraine emblématique de la tech, des startups, de l’emploi et de l’employabilité au Maroc.",
    isActive: true,
    createdAt: "2025-05-25T07:05:58.527Z",
    updatedAt: "2025-06-05T05:00:29.258Z",
    category: "Job Angel",
    country: "MA",
    showOnHomepage: true,
  },
  {
    id: 13,
    name: "Taha Benzekri",
    photoUrl: "/coaches/Taha-Benzekri.jpg",
    hasS3Photo: true,
    linkedinUrl: "https://www.linkedin.com/in/taha-benzekri-7048b315/",
    yearsOfExperience: 30,
    expertise: "Directeur Exécutif en charge du Capital Humain Groupe",
    sectors: "Commerce & Vente",
    description:
      "Leader engagé et stratège RH, Taha Benzekri consacre depuis plus de 30 ans sa carrière à la valorisation du capital humain au sein de grands groupes. Reconnu pour son expertise en transformation organisationnelle, développement des talents et accompagnement du changement,",
    isActive: true,
    createdAt: "2025-05-25T06:57:27.950Z",
    updatedAt: "2025-06-05T05:07:58.079Z",
    category: "Job Angel",
    country: "MA",
    showOnHomepage: true,
  },
  {
    id: 15,
    name: "Bertrand Gaulandeau",
    photoUrl: "/coaches/Bertrand-Gaulandeau.jpg",
    hasS3Photo: true,
    linkedinUrl: "https://www.linkedin.com/in/bertrand-gaulandeau-41363614/",
    yearsOfExperience: 20,
    expertise: "Directeur du capital humain Groupe Outsourcia",
    sectors: "Technologie & IT",
    description:
      "Architecte RH de la croissance et de l’engagement humain dans l’outsourcing",
    isActive: true,
    createdAt: "2025-05-25T07:14:05.863Z",
    updatedAt: "2025-06-13T23:22:38.654Z",
    category: "Job Angel",
    country: "IT",
    showOnHomepage: true,
  },
  {
    id: 2,
    name: "BENSOUDA MOUAD",
    photoUrl: "/coaches/BENSOUDA-MOUAD.jpg",
    hasS3Photo: true,
    linkedinUrl: "https://www.linkedin.com/in/mouad-bensouda-884249b0/",
    yearsOfExperience: 25,
    expertise: "DRH Groupe",
    sectors: "Immobilier & Construction",
    description:
      "25 ans d'expériences dans les RH au niveau des services, portuaire, logistique ,et industrie.\r\nPast président de l'AGEF Chamal et Past membre du bureau National de l'AGEF.\r\nLancement du premier HR Days AGEF Chamal à Tanger.",
    isActive: true,
    createdAt: "2025-05-07T06:11:18.931Z",
    updatedAt: "2025-06-16T06:28:14.888Z",
    category: "Job Angel",
    country: "MA",
    showOnHomepage: true,
  },
  {
    id: 1,
    name: "Karim Banaoui",
    photoUrl: "/coaches/Karim-Banaoui.jpg",
    hasS3Photo: true,
    linkedinUrl: "https://www.linkedin.com/in/karim-banaoui/",
    yearsOfExperience: 15,
    expertise: "Coach Professionnel, Expert RH HR TECH",
    sectors: "Ressources Humaines",
    description:
      "Expert en développement de carrière avec plus de 15 ans d'expérience dans le recrutement et la formation professionnelle. Je vous accompagne dans votre parcours professionnel et vous aide à valoriser vos compétences.",
    isActive: true,
    createdAt: "2025-05-07T06:11:10.265Z",
    updatedAt: "2025-06-22T20:33:09.631Z",
    category: "Coach carrière",
    country: "MA",
    showOnHomepage: true,
  },
  {
    id: 23,
    name: "Ghizlane BOUTARBOUCH",
    photoUrl: "/coaches/Ghizlane-BOUTARBOUCH.png",
    hasS3Photo: true,
    linkedinUrl: "https://www.linkedin.com/in/ghizlane-boutarbouch/",
    yearsOfExperience: 5,
    expertise: "chef de projet RH",
    sectors: "Ressources Humaines",
    description:
      "Forte expérience dans la gestion de projets SIRH (Systèmes d’Information des Ressources Humaines), incluant des systèmes de recrutement",
    isActive: true,
    createdAt: "2025-06-23T09:15:27.124Z",
    updatedAt: "2025-06-23T09:15:27.124Z",
    category: "Coach carrière",
    country: "MA",
    showOnHomepage: true,
  },
  {
    id: 11,
    name: "Estelle BRASSEUR",
    photoUrl: "/coaches/Estelle-BRASSEUR.jpg",
    hasS3Photo: true,
    linkedinUrl: "https://www.linkedin.com/in/estelle-brasseur-89b007a3/",
    yearsOfExperience: 19,
    expertise: "Directrice des Ressources Humaines ",
    sectors: "Immobilier & Construction",
    description: "DRH ",
    isActive: true,
    createdAt: "2025-05-19T18:54:18.263Z",
    updatedAt: "2025-06-16T14:19:37.577Z",
    category: "Expert technique",
    country: "ES",
    showOnHomepage: true,
  },
  {
    id: 24,
    name: "Mohammed Jadri",
    photoUrl: "/coaches/Mohammed-Jadri.jpg",
    hasS3Photo: true,
    linkedinUrl:
      "https://www.linkedin.com/in/mohammed-jadri-a2b40213/?locale=en_US",
    yearsOfExperience: 20,
    expertise: "économiste marocain ",
    sectors: "Finance & Banque",
    description:
      " un économiste marocain avec plus de 18 ans d’expérience dans des cabinets d’expertise, aujourd’hui directeur de l’Observatoire de l’Action Gouvernementale. Spécialiste en emploi, politiques publiques et accompagnement entrepreneurial, il intervient aussi en éducation financière, conseil stratégique et animation de conférences, tout en étant régulièrement sollicité par la presse pour ses analyses économiques.",
    isActive: true,
    createdAt: "2025-08-18T17:17:02.913Z",
    updatedAt: "2025-08-18T17:17:02.913Z",
    category: "Expert technique",
    country: "MA",
    showOnHomepage: true,
  },
  {
    id: 12,
    name: "Mme Asmâa Tazi",
    photoUrl: "/coaches/Asmaa-Tazi.jpg",
    hasS3Photo: true,
    linkedinUrl: "https://www.linkedin.com/in/asmaatazi/",
    yearsOfExperience: 20,
    expertise: "Directrice des Ressources Humaines & Communication",
    sectors: "Technologie & IT",
    description:
      "Plus de 22 ans d'expérience en Management Stratégique des Ressources Humaines dans des associations professionnelles de renom, des grands groupes marocains et au sein de multinationales dans divers secteurs d'activité: Télécom, BTP, FMCG, et ESN.\r\n",
    isActive: true,
    createdAt: "2025-05-23T08:09:21.423Z",
    updatedAt: "2025-06-16T14:25:08.073Z",
    category: "Job Angel",
    country: "MA",
    showOnHomepage: true,
  },
];

export default function OurCoaches() {
  const [category, setCategory] = useState("");
  const [sector, setSector] = useState("");
  const [experience, setExperience] = useState("");
  const categories = [...new Set(coachesData.map((c) => c.category))];
  const sectors = [...new Set(coachesData.map((c) => c.sectors))];
  const filteredCoaches = useMemo(() => {
    return coachesData.filter((coach) => {
      return (
        (category ? coach.category === category : true) &&
        (sector ? coach.sectors === sector : true) &&
        (experience ? coach.yearsOfExperience >= parseInt(experience) : true)
      );
    });
  }, [category, sector, experience]);

  const resetFilters = () => {
    setCategory("");
    setExperience("");
    setSector("");
  };

  return (
    <section id="coaches" className="min-h-screen bg-white flex flex-col items-center pt-6 pb-20">
      <div className="w-[90%] lg:container flex flex-col items-center text-center">
        <h2 className="my-4 lg:my-6 text-pretty text-4xl md:text-5xl font-bold lg:text-5xl font-work text-primary">
          Nos conseillers professionnels
        </h2>
        <p className="text-hover mb-8 max-w-3xl text-sm md:text-base lg:text-base font-nunito">
          À vos côtés pour révéler votre potentiel unique, transformer vos
          compétences en atouts décisifs et propulser votre carrière vers de
          nouveaux sommets.
        </p>
      </div>
      <div className="flex flex-col md:flex-row md:items-center lg:flex-row items-center gap-4 lg:mt-8">
        <div className="flex gap-2">
          <FilterIcon className="text-primary" />
          <p className="font-work text-primary md:text-nowrap">Filtrer par: </p>
        </div>
        <div className="flex sm:w-[90%] gap-2 sm:gap-2 lg:gap-2 md:justify-center md:gap-4">
          <Select
            value={category}
            onValueChange={(value) => setCategory(value === "all" ? "" : value)}
          >
            <SelectTrigger className="font-work sm:text-xs text-sm md:text-base sm:px-1 px-1 md:px-3 lg:px-3 ">
              <SelectValue placeholder="Catégories" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup className="font-nunito">
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select
            value={sector}
            onValueChange={(value) => setSector(value === "all" ? "" : value)}
          >
            <SelectTrigger className="font-work sm:text-xs text-sm md:text-base sm:px-1 px-1 md:px-3 lg:px-3">
              <SelectValue placeholder="Secteurs" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup className="font-nunito">
                <SelectItem value="all">Tous les secteurs</SelectItem>
                {sectors.map((sec) => (
                  <SelectItem key={sec} value={sec}>
                    {sec}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select
            value={experience}
            onValueChange={(value) =>
              setExperience(value === "all" ? "" : value)
            }
          >
            <SelectTrigger className="font-work sm:text-xs text-sm md:text-base px-3 lg:px-1 md:px-3 sm:px-1">
              <SelectValue placeholder="Expérience" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup className="font-nunito">
                <SelectItem value="all">
                  Tous les niveaux d&apos;expérience
                </SelectItem>
                <SelectItem value="5">5+ ans</SelectItem>
                <SelectItem value="10">10+ ans</SelectItem>
                <SelectItem value="15">15+ ans</SelectItem>
                <SelectItem value="20">20+ ans</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <Button
          variant="outline"
          onClick={resetFilters}
          className="bg-hover hover:bg-primary text-white hover:text-white"
        >
          <RotateCcw className="w-4 h-4" />
          Réinitialiser
        </Button>
      </div>
      <div className="w-[80%] lg:w-[90%] mt-8 lg:mt-16 grid gap-x-8 gap-y-8 lg:gap-y-16 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
        {filteredCoaches.map((member) => (
          <div
            key={member.id}
            className="flex flex-col items-center bg-background py-6 rounded-lg shadow-lg px-2"
          >
            <Avatar className="mb-4 size-20 border-2 border-primary md:mb-5 lg:size-24 object-cover ">
              <AvatarImage src={member.photoUrl} />
              <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <p className="text-center font-medium font-work text-primary">
              {member.name}
            </p>
            <p className="text-hover mt-1 text-xs text-center font-nunito">
              {member.expertise}
            </p>
            <Badge variant="secondary" className="bg-primary text-white mt-2 font-work">
              {member.category}
            </Badge>
            <p className="text-hover mt-1 text-xs text-center font-nunito">
              {member.yearsOfExperience} années d&apos;expérience
            </p>
            <p className="text-hover mt-1 text-xs text-center font-nunito">
              {member.sectors}
            </p>
          </div>
        ))}
      </div>
      {filteredCoaches.length === 0 && (
        <p className="text-center mt-10 font-work font-medium text-primary">
          Aucun coach ne correspond à vos critères.
        </p>
      )}
    </section>
  );
}
