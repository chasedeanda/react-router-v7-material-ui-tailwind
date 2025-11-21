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
      <div className="flex gap-8">
        <Skeleton
          variant="rectangular"
          width={"100%"}
          height={445}
          animation="wave"
        />
        <Skeleton
          variant="rectangular"
          width={"100%"}
          height={445}
          animation="wave"
        />
      </div>
      <div className="grid grid-cols-3 gap-8">
        <Skeleton
          variant="rectangular"
          width={"100%"}
          height={445}
          animation="wave"
          className="col-span-2"
        />
        <Skeleton
          variant="rectangular"
          width={"100%"}
          height={445}
          animation="wave"
        />
      </div>
    </div>
  );
}
