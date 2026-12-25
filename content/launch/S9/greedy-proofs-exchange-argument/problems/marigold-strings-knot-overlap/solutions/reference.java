import java.io.*;
import java.util.*;

public class Main {
    // the frame is [0, L]; piece i covers [l[i], r[i]]; a knot needs k shared length
    static int fewestPieces(int L, int k, int[] l, int[] r) {
        int[][] pieces = new int[l.length][];
        int size = l.length;
        for (int i = 0; i < size; i++) pieces[i] = new int[] {l[i], r[i]};
        Arrays.sort(pieces, 0, size, (a, b) -> Integer.compare(a[0], b[0]));
        int at = 0, best = 0, reach = 0, used = 0;
        while (reach < L) {
            int limit = used > 0 ? reach - k : 0;
            while (at < size && pieces[at][0] <= limit) {
                best = Math.max(best, pieces[at][1]);  // viz: see
                at++;
            }
            if (best <= reach) return -1;
            reach = best; used++;  // viz: tie
        }
        return used;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt(), k = in.nextInt();
        int[] l = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(fewestPieces(L, k, l, r));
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
