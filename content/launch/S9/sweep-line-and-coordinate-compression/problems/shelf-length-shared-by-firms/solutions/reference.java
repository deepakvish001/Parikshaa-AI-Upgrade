import java.io.*;
import java.util.*;

public class Main {
    // parcels[i] = {firm, l, r}. Return the length under at least k different firms.
    static int sharedLength(int[][] parcels, int k) {
        Arrays.sort(parcels, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        int n = parcels.length;
        int[] starts = new int[n];
        int[] ends = new int[n];
        int pieces = 0;
        int firm = 0, start = 0, end = 0;
        for (int i = 0; i <= n; i++) {
            int f = i < n ? parcels[i][0] : 0;
            int l = i < n ? parcels[i][1] : 0;
            int r = i < n ? parcels[i][2] : 0;
            if (f != firm || l > end) {
                if (firm != 0) {
                    starts[pieces] = start;
                    ends[pieces++] = end;
                }
                firm = f;
                start = l;
                end = r;
            } else {
                end = Math.max(end, r);
            }
        }
        Arrays.sort(starts, 0, pieces);
        Arrays.sort(ends, 0, pieces);
        int present = 0, last = 0, total = 0;
        for (int a = 0, b = 0; b < pieces; ) {
            boolean opens = a < pieces && starts[a] < ends[b];
            int at = opens ? starts[a++] : ends[b++];
            if (present >= k) total += at - last;
            present += opens ? 1 : -1;  // viz: step
            last = at;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[][] parcels = new int[n][3];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < 3; j++) parcels[i][j] = in.nextInt();
        System.out.println(sharedLength(parcels, k));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
