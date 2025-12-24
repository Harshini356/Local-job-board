import { createContext, useContext, useState, ReactNode } from "react";

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  contact: string;
};

type JobsContextType = {
  jobs: Job[];
  savedJobs: string[];
  addJob: (job: Job) => void;
  toggleSaveJob: (id: string) => void;
};

const JobsContext = createContext<JobsContextType | undefined>(undefined);

const initialJobs: Job[] = [
  {
    id: "1",
    title: "Shop Helper",
    company: "Sri Lakshmi Stores",
    location: "Chennai",
    contact: "9876543210",
  },
  {
    id: "2",
    title: "Delivery Boy",
    company: "FastDrop",
    location: "Coimbatore",
    contact: "9123456780",
  },
];

export function JobsProvider({ children }: { children: ReactNode }) {
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [savedJobs, setSavedJobs] = useState<string[]>([]);


  const addJob = (job: Job) => {
    setJobs((prev) => [job, ...prev]);
  };
  const toggleSaveJob = (id: string) => {
    setSavedJobs((prev) =>
      prev.includes(id)
        ? prev.filter((jobId) => jobId !== id)
        : [...prev, id]
    );
  };
  

  return (
    <JobsContext.Provider value={{ jobs, savedJobs, addJob, toggleSaveJob }}>

      {children}
    </JobsContext.Provider>
  );
}

export function useJobs() {
  const context = useContext(JobsContext);
  if (!context) {
    throw new Error("useJobs must be used within JobsProvider");
  }
  return context;
}
