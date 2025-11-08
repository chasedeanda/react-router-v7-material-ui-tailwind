import Skeleton from "@mui/material/Skeleton";

export default function DashboardSkeleton() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex gap-8 *:flex-1">
        <Skeleton
          variant="rectangular"
          width={210}
          height={118}
          animation="wave"
        />
        <Skeleton
          variant="rectangular"
          width={210}
          height={118}
          animation="wave"
        />
        <Skeleton
          variant="rectangular"
          width={210}
          height={118}
          animation="wave"
        />
        <Skeleton
          variant="rectangular"
          width={210}
          height={118}
          animation="wave"
        />
      </div>
      <Skeleton
        variant="rectangular"
        width={"100%"}
        height={800}
        animation="wave"
      />
    </div>
  );
}
