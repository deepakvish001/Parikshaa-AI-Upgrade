import java.io.*;
import java.util.*;

public class Main {
    // every group of the pahalwans in [low, high) as {weight, rotis, strength}, in increasing order of weight
    static long[][] groups(int low, int high, long[] weight, long[] rotis, long[] strength) {
        long[][] out = {{0, 0, 0}};
        for (int i = low; i < high; i++) {
            long[][] merged = new long[out.length * 2][];
            int a = 0, b = 0;
            for (int k = 0; k < merged.length; k++) {
                if (b >= out.length || (a < out.length && out[a][0] <= out[b][0] + weight[i])) {
                    merged[k] = out[a++];
                } else {
                    long[] g = out[b++];
                    merged[k] = new long[] {g[0] + weight[i], g[1] + rotis[i], g[2] + strength[i]};
                }
            }
            out = merged;
        }
        return out;
    }

    static long bestStrength(int n, long W, long R, long[] weight, long[] rotis, long[] strength) {
        long[][] left = groups(0, n / 2, weight, rotis, strength);
        long[][] right = groups(n / 2, n, weight, rotis, strength);
        int size = right.length, added = 0;
        long[] keys = new long[size];
        for (int i = 0; i < size; i++) keys[i] = right[i][1];
        Arrays.sort(keys);
        long[] tree = new long[size + 1];
        long best = 0;
        for (int k = left.length - 1; k >= 0; k--) {
            long[] g = left[k];
            if (g[0] > W || g[1] > R) continue;
            while (added < size && right[added][0] <= W - g[0]) {
                for (int i = below(keys, right[added][1] - 1) + 1; i <= size; i += i & -i) tree[i] = Math.max(tree[i], right[added][2]);
                added++;
            }
            long extra = 0;
            for (int i = below(keys, R - g[1]); i > 0; i &= i - 1) extra = Math.max(extra, tree[i]);
            best = Math.max(best, g[2] + extra);  // viz: join
        }
        return best;
    }

    static int below(long[] keys, long limit) {
        int low = 0, high = keys.length;
        while (low < high) {
            int mid = (low + high) / 2;
            if (keys[mid] <= limit) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long W = in.nextLong(), R = in.nextLong();
        long[] weight = new long[n], rotis = new long[n], strength = new long[n];
        for (int i = 0; i < n; i++) {
            weight[i] = in.nextLong();
            rotis[i] = in.nextLong();
            strength[i] = in.nextLong();
        }
        System.out.println(bestStrength(n, W, R, weight, rotis, strength));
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
