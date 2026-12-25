import java.io.*;
import java.util.*;

public class Main {
    static int leadChanges(int n, int m, int[][] asha, int[][] bela) {
        int i = 0, j = 0, last = 0, changes = 0;
        int leftA = asha[0][0], leftB = bela[0][0];
        long gap = 0;
        while (i < n && j < m) {
            int step = Math.min(leftA, leftB);
            gap += (long) step * (asha[i][1] - bela[j][1]);  // viz: piece
            if (gap != 0) {
                int now = gap > 0 ? 1 : -1;
                if (last != 0 && now != last) changes++;
                last = now;
            }
            leftA -= step;
            leftB -= step;
            if (leftA == 0 && ++i < n) leftA = asha[i][0];
            if (leftB == 0 && ++j < m) leftB = bela[j][0];
        }
        return changes;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] asha = new int[n][2];
        int[][] bela = new int[m][2];
        for (int[] p : asha) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        for (int[] p : bela) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        System.out.println(leadChanges(n, m, asha, bela));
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
