import java.io.*;
import java.util.*;

public class Main {
    // p[i] is the home of the parcel on shelf i, 1-indexed. Return the turns or -1.
    static int fewestTurns(int n, int[] p) {
        boolean[] seen = new boolean[n + 1];
        int odd = 0, even = 0;
        for (int start = 1; start <= n; start++) {
            if (seen[start]) continue;
            int length = 0;
            for (int at = start; !seen[at]; at = p[at]) {
                seen[at] = true;
                length++;  // viz: walk
            }
            if (length % 2 == 1) odd++;
            else even++;
        }
        if (even % 2 == 1) return -1;
        return (n - odd) / 2;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        System.out.println(fewestTurns(n, p));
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
