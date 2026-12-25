import java.io.*;
import java.util.*;

public class Main {
    // p[i] is the right shelf of the parcel on shelf i, for i = 1..n.
    static int minSwaps(int n, int k, int[] p) {
        boolean[] done = new boolean[n + 1];
        int[] rings = new int[n + 1];
        for (int start = 1; start <= n; start++) {
            if (done[start]) continue;
            int length = 0;
            for (int at = start; !done[at]; at = p[at]) {
                done[at] = true;
                length++;  // viz: walk
            }
            rings[length]++;
        }
        int need = k - rings[1], swaps = 0;
        for (int length = 2; length <= n; length++) {
            for (int r = 0; r < rings[length]; r++) {
                if (need <= 0) return swaps;
                swaps += need >= length ? length - 1 : need;  // viz: take
                need -= length;
            }
        }
        return swaps;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        System.out.println(minSwaps(n, k, p));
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
