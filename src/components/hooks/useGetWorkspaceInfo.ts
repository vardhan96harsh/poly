import { CustomWindow } from '@/types/types';
//import useGetUserInfo from './useGetUserInfo';

const dummyCertificate =
  'TkEyUFJEMDAwNF4jXnBCVWY0ZDN2UXRkdC1xYXJDcm1SWTU5V2ZHelRDMm9PU0hIc1NmNWd3RUVPUERQelRLd25ldDBJSzVkYjN1VjNRQ25XZldqU2gtSlRFYXBWdmRVLWJMRmcxdUExQWJ6dm1NZjk2bEhvLXBxdHd1NEFpaGFKWFM0UnBMSW9qU3lJbjgwcERyWE02SnU4Wnh5WTd3ZlZwUQ';
const dummyUrl = '/production/NA2PRD0004/sabacr2743038710177929174/';
const dummyUserId = 'emplo000000003081309';

const iFrame =
  window.parent.document.querySelector<HTMLIFrameElement>('#workspace');
const splitUrl =
  iFrame?.contentWindow?.location.pathname.split('/') || dummyUrl.split('/');

const customWindow = window.parent.parent as CustomWindow;

const useGetWorkspaceInfo = () => {
  //const { userData } = useGetUserInfo();
  const workspaceUrls = {
    contentId: splitUrl[2],
    contentLocation: splitUrl[3],
  };

  const userId = customWindow?.Saba?.site?.env?.session?.userId || dummyUserId;
  const apiCertificate =
    customWindow?.Saba?.site?.env?.microapp?.apiCertificate || dummyCertificate;

  return {
    workspaceUrls,
    userId,
    //userName: userData?.userName || '',
    userName: '',
    apiCertificate,
  };
};

export default useGetWorkspaceInfo;
