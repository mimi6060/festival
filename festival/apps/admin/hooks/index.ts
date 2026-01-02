// Utility hooks
export { useAuth } from './useAuth';
export { usePagination } from './usePagination';
export { useDebounce, useDebouncedCallback } from './useDebounce';
export { useWebSocket } from './useWebSocket';
export type { WebSocketMessage, UseWebSocketOptions, UseWebSocketReturn } from './useWebSocket';
export { useRealtimeData } from './useRealTimeData';
export type { RealtimeStats, RealtimeTransaction, RealtimeAlert, UseRealtimeDataOptions, UseRealtimeDataReturn } from './useRealTimeData';

// API Hooks - Re-export from api directory
export {
  // Festival hooks
  useFestivals,
  useFestival,
  useFestivalStats,
  useCreateFestival,
  useUpdateFestival,
  useDeleteFestival,
  festivalQueryKeys,
  // Ticket category hooks
  useTicketCategories,
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
  ticketCategoryQueryKeys,
  // User hooks
  useUsers,
  useUser,
  useCreateUser,
  useUpdateUser,
  useBanUser,
  useUnbanUser,
  useDeleteUser,
  userQueryKeys,
  // Artist hooks
  useArtists,
  useArtistsByFestival,
  useArtist,
  useArtistGenres,
  useCreateArtist,
  useUpdateArtist,
  useDeleteArtist,
  artistQueryKeys,
  // Stage hooks
  useStages,
  useStage,
  useCreateStage,
  useUpdateStage,
  useDeleteStage,
  stageQueryKeys,
  // Lineup / Performance hooks
  useLineup,
  usePerformance,
  useCreatePerformance,
  useUpdatePerformance,
  useDeletePerformance,
  useCancelPerformance,
  lineupQueryKeys,
  // Vendor hooks
  useVendors,
  useVendor,
  useCreateVendor,
  useUpdateVendor,
  useDeleteVendor,
  useToggleVendorOpen,
  vendorQueryKeys,
  // POI hooks
  usePois,
  usePoi,
  useCreatePoi,
  useUpdatePoi,
  useDeletePoi,
  useTogglePoiActive,
  poiQueryKeys,
  // Camping hooks
  useCampingZones,
  useCampingZone,
  useCreateCampingZone,
  useUpdateCampingZone,
  useDeleteCampingZone,
  campingQueryKeys,
} from './api';
export type { UserListParams, CreateUserData, UpdateUserData, ArtistListParams, LineupParams } from './api';
