import java.io.*;
import java.util.*;

public class Main {
    static int lower(int[] a, int size, int v) {
        int low = 0, high = size;
        while (low < high) {
            int mid = (low + high) >>> 1;
            if (a[mid] < v) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    static int read(int i, int size, int[] points, int[] stamp, int[] value) {
        int newest = 0, result = points[i];
        for (int node = i + size; node > 0; node >>= 1) {
            if (stamp[node] > newest) {
                newest = stamp[node];
                result = value[node];
            }
        }
        return result;
    }
    // doors[i] = {p, a, b} by position. Return the arrival minute of every start.
    static int[] arrivals(int L, int[][] doors, int[] starts) {
        int n = doors.length, q = starts.length;
        int[] all = new int[n + q];
        for (int i = 0; i < n; i++) all[i] = doors[i][2] - doors[i][0];
        System.arraycopy(starts, 0, all, n, q);
        Arrays.sort(all);
        int size = 0;
        for (int v : all)
            if (size == 0 || all[size - 1] != v) all[size++] = v;
        int[] stamp = new int[2 * size];
        int[] value = new int[2 * size];
        int step = 0;
        for (int i = n - 1; i >= 0; i--) {
            int p = doors[i][0];
            int low = lower(all, size, doors[i][1] - p), high = lower(all, size, doors[i][2] - p);
            int target = read(high, size, all, stamp, value);
            step++;  // viz: door
            for (int l = low + size, r = high + size; l < r; l >>= 1, r >>= 1) {
                if ((l & 1) == 1) {
                    stamp[l] = step;
                    value[l++] = target;
                }
                if ((r & 1) == 1) {
                    stamp[--r] = step;
                    value[r] = target;
                }
            }
        }
        int[] result = new int[q];
        for (int j = 0; j < q; j++) {
            result[j] = read(lower(all, size, starts[j]), size, all, stamp, value) + L;  // viz: porter
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int L = in.nextInt();
        int n = in.nextInt();
        int q = in.nextInt();
        int[][] doors = new int[n][3];
        for (int i = 0; i < n; i++)
            for (int k = 0; k < 3; k++) doors[i][k] = in.nextInt();
        int[] starts = new int[q];
        for (int j = 0; j < q; j++) starts[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int v : arrivals(L, doors, starts)) out.append(out.length() > 0 ? " " : "").append(v);
        System.out.println(out);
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
