/* eslint-disable @typescript-eslint/no-unused-vars */
import { Course, SecurityDomain, WorkspaceId } from '@/types/types';
import React, { useEffect, useState } from 'react';
import { createContext, useContext } from 'react';
import useGetWorkspaceInfo from '../hooks/useGetWorkspaceInfo';
import useIsOwner from '../hooks/useIsOwner';
import useIsPartner from '../hooks/useIsPartner';
import useData from '../hooks/useData';
import { Loader } from '../Loader';

interface ApiContextType {
  isPartner: boolean;
  isOwner: boolean;
  dataFileId: string;
  data: Course[];
  setData: React.Dispatch<React.SetStateAction<Course[]>>;
  workspaceId: WorkspaceId;
  userId: string;
  userName: string;
  apiCertificate: string;
  folderName: string;
  folderSecurityDomain: SecurityDomain;
  folderId: string;
}

const ApiContext = createContext<ApiContextType | null>(null);

export const useApiContext = () => {
  const apiContext = useContext(ApiContext);

  if (!apiContext) {
    throw new Error(
      'useApiContext has to be used within <ApiContext.Provider>'
    );
  }

  return apiContext;
};

export const ApiProvider = ({ children }: { children: React.ReactNode }) => {
  const { workspaceUrls, userId, apiCertificate, userName } =
    useGetWorkspaceInfo();
  const { isOwner, isLoadingOwner } = useIsOwner();
  const { isPartner, isLoadingPartner } = useIsPartner();
  const {
    workspaceData,
    dataFileId,
    folderName,
    folderSecurityDomain,
    folderId,
    isLoadingData,
  } = useData();
  const [data, setData] = useState<Course[]>([]);

  useEffect(() => {
    setData(workspaceData);
  }, [workspaceData]);

  return (
    <ApiContext.Provider
      value={{
        isPartner,
        dataFileId,
        data,
        setData,
        isOwner,
        workspaceId: workspaceUrls,
        userId,
        userName,
        apiCertificate,
        folderName,
        folderSecurityDomain,
        folderId,
      }}
    >
      {isLoadingData || isLoadingOwner || isLoadingPartner ? (
        <Loader />
      ) : (
        children
      )}
    </ApiContext.Provider>
  );
};
